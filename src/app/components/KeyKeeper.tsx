import { useState, useEffect } from "react";
import { Trash2, Plus } from "lucide-react";
import { AppRecord } from "../../types/global";
import toast from "react-hot-toast";
type Filters = {
    category: string[];
};
export default function KeyKeeper() {
    const initialState: AppRecord = {
        id: 0,
        title: '',
        notes: '',
        platform_name: '',
        website_url: '',
        username: '',
        encrypted_password: '',
        category: '',
        is_favorite: 0,
        hostname: '',
        port: 0,
        created_at: '',
        updated_at: ''
    }
    const [formInputs, setFormInputs] = useState<AppRecord>(initialState);
    const [categories, setCategories] = useState<string[]>([]);
    const initialFilters: Filters = {
        category: ["All"],
    };
    const [filters, setFilters] = useState(initialFilters)

    const [records, setRecords] = useState<AppRecord[]>([])
    const [tasks, setTasks] = useState<any[]>(() => {
        const saved = localStorage.getItem("tasks");
        return saved ? JSON.parse(saved) : [];
    });

    useEffect(() => {
        console.log("")
    }, [records])

    useEffect(() => {
        window.electronAPI.getRecords(filters).then((data) => {
            setRecords(data);
        });
        window.electronAPI.getCategories().then((data) => {
            const categoryList = data.map(item => item.category);
            setCategories(['All', ...categoryList]);
        })
    }, [filters.category]);
    // useEffect(() => {

    //     localStorage.setItem("tasks", JSON.stringify(tasks));
    // }, [tasks]);

    const addTask = () => {
        // if (!input.trim()) return;
        // setTasks([
        //     ...tasks,
        //     { id: Date.now(), text: input.trim(), completed: false },
        // ]);
        // setInput("");
        // const record: AppRecord = {
        //     title: input,
        //     notes: 'Notes',
        //     platform_name: 'dd',
        //     website_url: 'url:://',
        //     username: 'no user ',
        //     encrypted_password: 'sdfsdfsSDFDFSF',
        //     category: null,
        //     is_favorite: 0
        // }
        window.electronAPI.storeRecord(formInputs).then((data) => {
            console.log(data);
        })
    };

    const toggleTask = (id: string) => {
        setTasks(
            tasks.map((task) =>
                task.id === id ? { ...task, completed: !task.completed } : task
            )
        );
    };

    const deleteTask = (id: number) => {
        window.electronAPI.deleteRecord(id).then((data) => {
            setRecords(data);
        })
    };

    const clearFilters = () => {
        setFilters(initialFilters)
    };
    async function exportDB() {
        const res = await window.electronAPI.exportDatabase();
        if (res.success) {
            toast.success("Exported: " + res.path);
        } else {
            toast.error("Error: " + res.message);
        }
    }
    async function importDB() {
        const res = await window.electronAPI.importDatabase();
        if (res.success) {
            toast.success("Database imported successfully");
        } else {
            toast.error("Error: " + res.message);
        }
    }

    // const filteredTasks = tasks.filter((task) => {
    //     if (filter === "active") return !task.completed;
    //     if (filter === "completed") return task.completed;
    //     return true;
    // });

    return (
        <div className=" flex flex-col items-center justify-center p-4 w-full">
            <div className="max-w-7/12">
                <h1 className="text-3xl font-bold text-center mb-6">
                    M!
                </h1>
                {/* Input */}
                <form className="flex flex-col gap-2 mb-6  " onSubmit={addTask}>
                    <button onClick={exportDB}>export</button>
                    <button onClick={importDB}>import</button>
                    <input
                        type="text"
                        placeholder="Enter Title"
                        value={formInputs.title}
                        onChange={(e) => setFormInputs({ ...formInputs, title: e.target.value })}
                        // onKeyDown={(e) => e.key === "Enter" && addTask()}
                        className="text-lg bg-transparent outline-none border-b border-neutral-700  py-2 placeholder-white/70 focus:outline-none  focus:border-white"
                        required={true}
                    />
                    <textarea
                        placeholder="Description"
                        value={formInputs.notes}
                        onChange={(e) => setFormInputs({ ...formInputs, notes: e.target.value })}
                        // onKeyDown={(e) => e.key === "Enter" && addTask()}
                        className="text-xs bg-transparent outline-none border-b border-neutral-700 py-2 placeholder-white/70 focus:outline-none  focus:border-white"
                    />
                    <select id="countries" className="bg-transparent outline-none placeholder-white/70 border-b border-neutral-700 py-2 text-xs" onChange={(e) => setFormInputs({ ...formInputs, category: e.target.value })}>
                        <option className="text-black" selected>Choose a country</option>
                        <option className="text-black" value="Website Accounts">Website Accounts</option>
                        <option className="text-black" value="Server Access">Server Access</option>
                        <option className="text-black" value="FTP / SFTP Access">FTP / SFTP Access</option>
                        <option className="text-black" value="Database Access">Database Access</option>
                        <option className="text-black" value="Hosting / Domain Accounts">Hosting / Domain Accounts</option>
                        <option className="text-black" value="Cloud & Infrastructure">Cloud & Infrastructure</option>
                        <option className="text-black" value="Network Devices"> Network Devices</option>
                        <option className="text-black" value="Application Accounts">Application Accounts</option>
                        <option className="text-black" value="Email Accounts">Email Accounts</option>
                        <option className="text-black" value="Backup & Storage">Backup & Storage</option>
                    </select>
                    {
                        ["Website Accounts"].includes(formInputs.category) ?
                            <input
                                type="text"
                                placeholder="Website Name"
                                value={formInputs.platform_name}
                                onChange={(e) => setFormInputs({ ...formInputs, platform_name: e.target.value })}
                                // onKeyDown={(e) => e.key === "Enter" && addTask()}
                                className="text-xs bg-transparent outline-none border-b border-neutral-700 py-2 placeholder-white/70 focus:outline-none focus:border-white"
                            />
                            : null
                    }
                    {
                        ["Database Access", "FTP / SFTP Access", "Server Access"].includes(formInputs.category) ?
                            <div className="grid grid-cols-2 gap-4">
                                <input
                                    type="text"
                                    placeholder="Hostname"
                                    value={formInputs.hostname}
                                    onChange={(e) => setFormInputs({ ...formInputs, hostname: e.target.value })}
                                    // onKeyDown={(e) => e.key === "Enter" && addTask()}
                                    className="text-xs bg-transparent outline-none border-b border-neutral-700 py-2 placeholder-white/70 focus:outline-none  focus:border-white"
                                />
                                <input
                                    type="number"
                                    placeholder="Port"
                                    value={formInputs.port}
                                    onChange={(e) => setFormInputs({ ...formInputs, port: parseInt(e.target.value) })}
                                    // onKeyDown={(e) => e.key === "Enter" && addTask()}
                                    className="text-xs bg-transparent outline-none border-b border-neutral-700 py-2 placeholder-white/70 focus:outline-none  focus:border-white"
                                />
                            </div>
                            : null
                    }
                    {
                        ["Website Accounts", "Database Access", "FTP / SFTP Access", "Server Access"].includes(formInputs.category) ?
                            <div className="grid grid-cols-2 gap-4">
                                <input
                                    type="text"
                                    placeholder="Username"
                                    value={formInputs.username}
                                    onChange={(e) => setFormInputs({ ...formInputs, username: e.target.value })}
                                    // onKeyDown={(e) => e.key === "Enter" && addTask()}
                                    className="text-xs bg-transparent outline-none border-b border-neutral-700 py-2 placeholder-white/70 focus:outline-none  focus:border-white"
                                />
                                <input
                                    type="text"
                                    placeholder="Password"
                                    value={formInputs.encrypted_password}
                                    onChange={(e) => setFormInputs({ ...formInputs, encrypted_password: e.target.value })}
                                    // onKeyDown={(e) => e.key === "Enter" && addTask()}
                                    className="text-xs bg-transparent outline-none border-b border-neutral-700 py-2 placeholder-white/70 focus:outline-none  focus:border-white"
                                />
                            </div>
                            : null
                    }
                    <input
                        type="text"
                        placeholder="Plateform Url"
                        value={formInputs.website_url}
                        onChange={(e) => setFormInputs({ ...formInputs, website_url: e.target.value })}
                        // onKeyDown={(e) => e.key === "Enter" && addTask()}
                        className="text-xs bg-transparent outline-none border-b border-neutral-700 py-2 placeholder-white/70 focus:outline-none  focus:border-white"
                    />


                    <button
                        type="submit"
                        // onClick={addTask}
                        className="px-4 py-2.5 hover:scale-105 transition flex items-center justify-center gap-2 backdrop-blur-xl border border-neutral-700 bg-secondary"
                    >
                        <Plus size={20} /> Add
                    </button>
                </form>

                {/* Footer */}
                <div className="flex justify-between items-center my-6 text-sm">
                    <div className="flex gap-2">
                        {categories.map((category) => (
                            <button
                                key={category}
                                onClick={() => {
                                    let updatedCategories = [...filters.category];
                                    if (updatedCategories.includes(category)) {
                                        updatedCategories = updatedCategories.filter(c => c !== category);
                                    } else {
                                        updatedCategories.push(category);
                                    }
                                    if (category !== "All") {
                                        updatedCategories = updatedCategories.filter(c => c !== "All");
                                    }
                                    if (updatedCategories.length === 0) {
                                        updatedCategories = ["All"];
                                    }
                                    if (updatedCategories.includes("All")) {
                                        updatedCategories = ["All"];
                                    }
                                    setFilters({
                                        ...filters,
                                        category: updatedCategories
                                    });
                                }}
                                className={`group inline-block flex-col lg:flex-row gap-1 lg:gap-2 border w-full px-4 py-1 md:px-2 md:py-2 hover:bg-secondary transition-all duration-300 cursor-pointer text-xs lg:items-center  font-body ${filters.category.includes(category)
                                    ? "bg-secondary text-white border-neutral-700"
                                    : "bg-black text-white/70 border-white/10"
                                    }`}
                            >
                                {category}
                            </button>
                        ))}

                    </div>
                    <div>
                        <button
                            onClick={clearFilters}
                            className="group inline-block flex-col lg:flex-row gap-1 lg:gap-2 border w-full px-4 py-1 md:px-2 md:py-2 hover:bg-secondary transition-all duration-300 cursor-pointer text-xs lg:items-center  font-body bg-secondary text-white border-neutral-700"
                        >
                            Clear
                        </button>
                    </div>
                </div>
                <span>{records.length} records</span>
                {/* List */}
                <ul className="max-h-800 overflow-y-auto grid grid-cols-1 lg:grid-cols-2 gap-3">

                    {records.map((record, index) => (
                        <>
                            <div className="group relative w-80 bg-secondary backdrop-blur-xl border border-neutral-700 shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300 p-5">
                                <div className="flex items-start justify-between mb-3">
                                    <div className="flex gap-1 items-end">
                                        <h3 className="text-lg font-semibold text-white">
                                            {record.title}
                                            <span className="text-yellow-400 text-xs ml-2">
                                                {record.platform_name}
                                            </span>
                                        </h3>
                                    </div>
                                    <button className="text-gray-400 hover:text-gray-600 transition">
                                        ⋯
                                    </button>
                                </div>
                                <p className="text-sm font-medium text-gray-700">
                                </p>
                                <a href={record.website_url} target="_blank" className="text-sm text-indigo-500 hover:underline break-all">
                                    {record.website_url}
                                </a>
                                {/* <div className="my-4 h-px bg-gray-200 bg-neutral-700">
                                </div> */}

                                <div className="space-y-2 text-sm">
                                    {
                                        ["Database Access", "FTP / SFTP Access", "Server Access"].includes(record.category) ?
                                            <div className="flex flex-col items-start justify-between ">
                                                <span className="text-gray-400 text-xs">Hostname/Port</span>
                                                <span className="font-medium text-gray-100 text-sm">
                                                    {record.hostname}:{record.port}
                                                </span>
                                            </div>
                                            : null
                                    }
                                    {
                                        record.username && <div className="flex items-center justify-between">
                                            <span className="text-gray-400 text-xs">User Account</span>
                                            <span className="font-medium text-gray-100">
                                                {record.username}
                                            </span>
                                        </div>
                                    }
                                    {
                                        record.encrypted_password && <div className="flex items-center justify-between">
                                            <span className="text-gray-400 text-xs">Password</span>
                                            <span className="font-medium tracking-widest text-gray-100">
                                                {record.encrypted_password}
                                            </span>
                                        </div>
                                    }
                                </div>
                                {
                                    record.notes && <div className="mt-4">
                                        <p className="text-xs uppercase tracking-wide text-gray-400 mb-1">
                                            Notes
                                        </p>
                                        <p className="text-sm text-gray-600 line-clamp-2">
                                            {record.notes}
                                        </p>
                                    </div>
                                }
                                <div className="flex justify-between mt-5">
                                    <span className="inline-flex items-center rounded-full bg-gray-100 px-3 py-1 text-xs font-medium text-gray-600">
                                        {record.category}
                                    </span>
                                    <button
                                        onClick={() => deleteTask(record.id)}
                                        className="text-red-300 hover:text-red-500 transition"
                                    >
                                        <Trash2 size={18} />
                                    </button>
                                </div>
                            </div>
                        </>

                    ))}
                    {/* {filteredTasks.map((task) => (
                        <li
                            key={task.id}
                            className="flex items-center justify-between bg-white/30 px-4 py-2 rounded-lg hover:bg-white/40 transition"
                        >
                            <div
                                onClick={() => toggleTask(task.id)}
                                className="flex items-center gap-3 cursor-pointer"
                            >
                                <div
                                    className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${task.completed
                                        ? "bg-green-400 border-green-400"
                                        : "border-white"
                                        }`}
                                >
                                    {task.completed && <Check size={14} />}
                                </div>
                                <span
                                    className={`${task.completed
                                        ? "line-through opacity-60"
                                        : ""
                                        }`}
                                >
                                    {task.text}
                                </span>
                            </div>

                            <button
                                onClick={() => deleteTask(task.id)}
                                className="text-red-300 hover:text-red-500 transition"
                            >
                                <Trash2 size={18} />
                            </button>
                        </li>
                    ))} */}
                </ul>
            </div>
        </div>
    );
}