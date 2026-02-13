import {
  BaseRecord,
  DataProvider,
  GetListParams,
  GetListResponse,
} from "@refinedev/core";
import { MOCK_SUBJECTS } from "@/constants/mock-data";

export const dataProvider: DataProvider = {
  getList: async <TData extends BaseRecord = BaseRecord>({
    resource,
  }: GetListParams): Promise<GetListResponse<TData>> => {
    if (resource !== "subjects") return { data: [] as TData[], total: 0 };
    return {
      data: MOCK_SUBJECTS as unknown as TData[],
      total: MOCK_SUBJECTS.length,
    };
  },
  getOne: () => {
    throw new Error("Method not implemented.");
  },
  getMany: () => {
    throw new Error("Method not implemented.");
  },
  create: () => {
    throw new Error("Method not implemented.");
  },
  update: () => {
    throw new Error("Method not implemented.");
  },
  updateMany: () => {
    throw new Error("Method not implemented.");
  },
  deleteOne: () => {
    throw new Error("Method not implemented.");
  },
  deleteMany: () => {
    throw new Error("Method not implemented.");
  },
  getApiUrl: () => "",
};
