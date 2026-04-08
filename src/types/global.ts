declare global {
    interface Window {
        electronAPI: IElectronAPI
    }
}
//App context bridge interface
export interface IElectronAPI {

    //Final Channel
    getRecords: (data: any) => Promise<AppRecord[]>;
    storeRecord: (data: AppRecord) => Promise<any>;
    deleteRecord: (id: number) => Promise<any>;

    getCategories: () => Promise<{ category: string }[]>;
    exportDatabase: () => Promise<any>;
    importDatabase: () => Promise<any>;
}

export enum CommunicationChannel {
    TOTAL_RECORDS = "total-records",
    GET_RECORDS = "get-records",
    GET_RECORD = "get-record",
    STORE_RECORD = "store-record",
    DELETE_RECORD = "delete-record",
    UPDATE_RECORD = "update-record",

    GET_CATEGORIES = "get-categories",

    EXPORT_DATABASE = "export-database",
    IMPORT_DATABASE = "import-database"
}

export interface AppRecord {
    id: number;
    title: string;
    notes: string;
    platform_name: string;
    website_url: string;
    username: string;
    encrypted_password: string;
    category: string;
    is_favorite: number;
    hostname: string;
    port: number;
    created_at: string;
    updated_at: string;
}

// export interface PlatformPassword {
//     id?: number;
//     title: string;
//     notes: string;
//     platform_name: string;
//     website_url: string;
//     username: string;
//     encrypted_password: string;
//     category: string;
//     is_favorite: number;
//     created_at?: string;
//     updated_at?: string;
// }




export type GetRequestConfig = {
    params: Record<string, any>;
}
export type GetByIDRequestConfig = {
    id: string;
}

export type PostRequestConfig = {
    data: Record<string, any>;
}

export type PutRequestConfig = {
    data: Record<string, any>;
    id: string;
}
export type DeleteRequestConfig = {
    id: string;
}

export type BrowserWindow = {
    url: string;
}
