import { BrowserWindow, ipcMain } from "electron";

import { CommunicationChannel } from "../types/global";
import DBManager from "../db-manager/index";
const db = new DBManager();
db.createTable();
export function registerAppMainIpcHandlers(mainWindow: BrowserWindow) {

    ipcMain.on(CommunicationChannel.GET_RECORDS, async (event: Electron.IpcMainEvent, data: any) => {
        try {
            console.log(data);
            const records = db.getRecords(1,data.category??[], 20, '');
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
}