import { BrowserWindow, ipcMain, dialog, app } from "electron";
import path from "path";
import fs from "fs";
import { CommunicationChannel } from "../types/global";
import Database from "better-sqlite3";
import DBManager from "../db-manager/index";
const db = DBManager;
db.createTable();
export function registerAppMainIpcHandlers(mainWindow: BrowserWindow) {

    ipcMain.on(CommunicationChannel.GET_RECORDS, async (event: Electron.IpcMainEvent, data: any) => {
        try {
            console.log(data);
            const records = db.getRecords(1, data.category ?? [], 20, '');
            // const records = db.getAllRecords();
            // console.log(d);
            event.sender.send(CommunicationChannel.GET_RECORDS, records);
        } catch (error) {
            console.log(error);
        }
    });
    ipcMain.on(CommunicationChannel.GET_CATEGORIES, async (event: Electron.IpcMainEvent, data: any) => {
        try {
            const records = db.getCategories();
            event.sender.send(CommunicationChannel.GET_CATEGORIES, records);
        } catch (error) {
            console.log(error);
        }
    });

    ipcMain.on(CommunicationChannel.GET_RECORD, async (event: Electron.IpcMainEvent, data: any) => {
        try {
            const records = db.getAllRecords();
            console.log("TTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTT")
            console.log(records);
            event.sender.send(CommunicationChannel.GET_RECORDS, records);
        } catch (error) {
            console.log(error);
        }
    });
    ipcMain.on(CommunicationChannel.STORE_RECORD, async (event: Electron.IpcMainEvent, data: any) => {
        try {
            console.log(data);
            const getAllRecords = db.getAllRecords();
            console.log(getAllRecords)
            const records = db.createRecord(data);
            console.log("TTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTT")
            console.log(records);
            event.sender.send(CommunicationChannel.GET_RECORDS, records);
        } catch (error) {
            console.log(error);
        }
    });
    ipcMain.on(CommunicationChannel.UPDATE_RECORD, async (event: Electron.IpcMainEvent, data: any) => {
        try {
            const records = db.getAllRecords();
            console.log("TTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTT")
            console.log(records);
            event.sender.send(CommunicationChannel.GET_RECORDS, records);
        } catch (error) {
            console.log(error);
        }
    });
    ipcMain.on(CommunicationChannel.DELETE_RECORD, async (event: Electron.IpcMainEvent, id: number) => {
        try {
            const status = db.deleteRecord(id);
            console.log(status);
            const records = db.getAllRecords();
            event.sender.send(CommunicationChannel.DELETE_RECORD, records);
        } catch (error) {
            console.log(error);
        }
    });


    /*******
     * Export database handler
     */
    ipcMain.handle(CommunicationChannel.EXPORT_DATABASE, async () => {
        try {
            console.log('export db');
            const { canceled, filePath } = await dialog.showSaveDialog({
                title: "Export Database",
                defaultPath: `backup-${Date.now()}.db`,
                filters: [{ name: "SQLite DB", extensions: ["db"] }]
            });

            if (canceled || !filePath) {
                return { success: false, message: "Cancelled" };
            }

            return db.exportDatabase(filePath);

        } catch (err: any) {
            return { success: false, message: err.message };
        }
    });

    /***
     * Import database handler
     */
    ipcMain.handle(CommunicationChannel.IMPORT_DATABASE, async () => {
        try {
            console.log('import db');

            const { canceled, filePaths } = await dialog.showOpenDialog({
                title: "Import Database",
                properties: ["openFile"],
                filters: [{ name: "SQLite DB", extensions: ["db"] }]
            });

            if (canceled || !filePaths || filePaths.length === 0) {
                return { success: false, message: "Cancelled" };
            }

            const importPath = filePaths[0];
            const dbPath = DBManager.getPath();
            DBManager.close();
            fs.copyFileSync(importPath, dbPath);
            DBManager.reload();
            // Close current DB connection first
            return { success: true, message: "Database imported successfully" };
        } catch (err: any) {
            return { success: false, message: err.message };
        }
    });
}