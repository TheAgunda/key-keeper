// See the Electron documentation for details on how to use preload scripts:
// https://www.electronjs.org/docs/latest/tutorial/process-model#preload-scripts
import { ipcRenderer, contextBridge } from "electron";
import { CommunicationChannel, PlatformPassword } from "./types/global";
window.addEventListener("DOMContentLoaded", () => {
    const replaceText = (selector: string, text: string) => {
        const element = document.getElementById(selector);
        if (element) element.innerText = text;
    };
    for (const type of ["chrome", "node", "electron"]) {
        console.log(type);
        replaceText(`${type}-version`, process.versions[type]);
    }
});

contextBridge.exposeInMainWorld('electronAPI', {
    getRecords: (data: any) => sendAndReceive(CommunicationChannel.GET_RECORDS, data),
    storeRecord: (data: PlatformPassword) => sendAndReceive(CommunicationChannel.STORE_RECORD, data),
    deleteRecord: (data: number) => sendAndReceive(CommunicationChannel.DELETE_RECORD, data),

    getCategories: (data: any) => sendAndReceive(CommunicationChannel.GET_CATEGORIES, data),

    exportDatabase: () => ipcRenderer.invoke(CommunicationChannel.EXPORT_DATABASE),
    importDatabase: () => ipcRenderer.invoke(CommunicationChannel.IMPORT_DATABASE)
});

/** Define a function to send a message to the main process and await a response */
const sendAndReceive = (channel: CommunicationChannel, data: any) => {
    return new Promise((resolve, reject) => {
        // console.log(channel, data);
        ipcRenderer.send(channel, data);
        ipcRenderer.once(channel, (event, response) => {
            if (response.error) {
                reject(response.error);
            } else {
                resolve(response);
            }
        });
    });
};