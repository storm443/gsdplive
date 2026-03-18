import { Injectable, OnModuleInit, OnModuleDestroy, Logger } from '@nestjs/common';
import neo4j, { Driver, Session } from 'neo4j-driver';
import { AppConfigService } from '../../config/config.service';

@Injectable()
export class KnowledgeGraphService implements OnModuleInit, OnModuleDestroy {
  private driver!: Driver;
  private readonly logger = new Logger(KnowledgeGraphService.name);

  constructor(private config: AppConfigService) {}

  async onModuleInit() {
    try {
      this.driver = neo4j.driver(
        this.config.neo4jUri,
        neo4j.auth.basic(this.config.neo4jUser, this.config.neo4jPassword),
      );
      await this.driver.verifyConnectivity();
      this.logger.log('Connected to Neo4j');
    } catch (error) {
      this.logger.warn('Neo4j connection failed — KG endpoints will return empty results');
    }
  }

  async onModuleDestroy() {
    if (this.driver) {
      await this.driver.close();
    }
  }

  private getSession(): Session | null {
    if (!this.driver) return null;
    return this.driver.session();
  }

  async getGene(symbol: string) {
    const session = this.getSession();
    if (!session) {
      return {
        symbol,
        diseases: [],
        pathways: [],
        evidence: [],
        message: 'Neo4j not connected — no graph data available',
      };
    }

    try {
      const result = await session.run(
        `
        MATCH (g:Gene {symbol: $symbol})
        OPTIONAL MATCH (g)-[a:ASSOCIATED_WITH]->(d:Disease)
        OPTIONAL MATCH (g)-[:INVOLVED_IN]->(p:Pathway)
        OPTIONAL MATCH (g)-[:SUPPORTED_BY]->(e:Evidence)
        RETURN g,
          collect(DISTINCT {disease: d.name, effect: a.effect, pvalue: a.pvalue, oddsRatio: a.oddsRatio}) as diseases,
          collect(DISTINCT p.name) as pathways,
          collect(DISTINCT {source: e.source, summary: e.summary}) as evidence
        `,
        { symbol },
      );

      if (result.records.length === 0) {
        return { symbol, diseases: [], pathways: [], evidence: [] };
      }

      const record = result.records[0];
      return {
        symbol,
        diseases: record.get('diseases').filter((d: any) => d.disease),
        pathways: record.get('pathways').filter(Boolean),
        evidence: record.get('evidence').filter((e: any) => e.source),
      };
    } finally {
      await session.close();
    }
  }

  async getDisease(ontologyId: string) {
    const session = this.getSession();
    if (!session) {
      return {
        ontologyId,
        genes: [],
        message: 'Neo4j not connected — no graph data available',
      };
    }

    try {
      const result = await session.run(
        `
        MATCH (d:Disease {ontologyId: $ontologyId})<-[a:ASSOCIATED_WITH]-(g:Gene)
        RETURN d.name as name,
          collect({symbol: g.symbol, effect: a.effect, pvalue: a.pvalue, oddsRatio: a.oddsRatio}) as genes
        ORDER BY a.pvalue ASC
        `,
        { ontologyId },
      );

      if (result.records.length === 0) {
        return { ontologyId, genes: [] };
      }

      const record = result.records[0];
      return {
        ontologyId,
        name: record.get('name'),
        genes: record.get('genes'),
      };
    } finally {
      await session.close();
    }
  }

  async search(query: string) {
    const session = this.getSession();
    if (!session) {
      return {
        results: [],
        message: 'Neo4j not connected — no graph data available',
      };
    }

    try {
      const result = await session.run(
        `
        CALL {
          MATCH (g:Gene) WHERE toLower(g.symbol) CONTAINS toLower($query)
          RETURN 'Gene' as type, g.symbol as name, null as ontologyId
          UNION
          MATCH (d:Disease) WHERE toLower(d.name) CONTAINS toLower($query)
          RETURN 'Disease' as type, d.name as name, d.ontologyId as ontologyId
          UNION
          MATCH (p:Pathway) WHERE toLower(p.name) CONTAINS toLower($query)
          RETURN 'Pathway' as type, p.name as name, null as ontologyId
        }
        RETURN type, name, ontologyId
        LIMIT 20
        `,
        { query },
      );

      return {
        results: result.records.map((r) => ({
          type: r.get('type'),
          name: r.get('name'),
          ontologyId: r.get('ontologyId'),
        })),
      };
    } finally {
      await session.close();
    }
  }
}
