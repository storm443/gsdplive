import { Injectable, HttpException } from '@nestjs/common';
import axios from 'axios';

@Injectable()
export class PredictionService {

  async predict(modelName: string, features: any) {
    try {

      const baseUrl = process.env.ML_API_URL || "https://gsdp-ml-model.onrender.com";
      const response = await axios.post(
        `${baseUrl}/prediction`,
        {
          model: modelName,
          inputs: features
        },
        {
          headers: {
            "x-api-key": process.env.API_KEY
          }
        }
      );

      return response.data;

    } catch (error: any) {

      throw new HttpException(
        error.response?.data || "Prediction failed",
        error.response?.status || 500
      );

    }
  }

  async getSchema(model: string) {
    try {

      const baseUrl = process.env.ML_API_URL || "https://gsdp-ml-model.onrender.com";
      const response = await axios.get(
        `${baseUrl}/schema/${model}`,
        {
          headers: {
            "x-api-key": process.env.API_KEY
          }
        }
      );

      return response.data;

    } catch (error: any) {

      throw new HttpException(
        error.response?.data || "Schema fetch failed",
        error.response?.status || 500
      );

    }
  }

}
