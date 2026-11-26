// app.js

// Tamsui-Xinyi Line (Red Line) Default Configuration
const DEFAULT_CONFIG = {
    theme: {
        line: "#e30022",    // 淡水信義線紅
        text: "#ff8c00",    // 橘色文字
        arrow: "#00e600",   // 綠色箭頭
        left: "#00e600",    // 綠色左標
        bg: "#000000"
    },
    route: {
        code: "R",
        name_zh: "淡水信義線",
        name_en: "Tamsui-Xinyi Line"
    },
    display: {
        sec_route: 3.0,
        sec_station_zh: 3.0,
        sec_station_en: 3.0,
        sec_transfer_hold: 2.5,
        scroll_speed: 1.5,
        left_label_mode: "time", // "time" or "door"
        panel_width: 270
    },
    stations: [
        { code: "02", name_zh: "象山", name_en: "Xiangshan", transfer_zh: "", transfer_en: "", door_side: "left" },
        { code: "03", name_zh: "台北101/世貿", name_en: "Taipei 101/世貿", transfer_zh: "", transfer_en: "", door_side: "right" },
        { code: "04", name_zh: "信義安和", name_en: "Xinyi Anhe", transfer_zh: "", transfer_en: "", door_side: "right" },
        { code: "05", name_zh: "大安", name_en: "大安", transfer_zh: "本站可轉乘文湖線", transfer_en: "Transfer station for Wenhu Line", door_side: "right" },
        { code: "06", name_zh: "大安森林公園", name_en: "Daan Forest Park", transfer_zh: "", transfer_en: "", door_side: "right" },
        { code: "07", name_zh: "東門", name_en: "Dongmen", transfer_zh: "本站可轉乘中和新蘆線", transfer_en: "Transfer station for Zhonghe-Xinlu Line", door_side: "right" },
        { code: "08", name_zh: "中正紀念堂", name_en: "C.K.S. Memorial Hall", transfer_zh: "本站可轉乘松山新店線", transfer_en: "Transfer station for Songshan-Xindian Line", door_side: "right" },
        { code: "09", name_zh: "台大醫院", name_en: "NTU Hospital", transfer_zh: "", transfer_en: "", door_side: "right" },
        { code: "10", name_zh: "台北車站", name_en: "Taipei Main Station", transfer_zh: "本站可轉乘板南線、台鐵、高鐵", transfer_en: "Transfer station for Bannan Line, TRA, HSR", door_side: "right" },
        { code: "11", name_zh: "中山", name_en: "Zhongshan", transfer_zh: "本站可轉乘松山新店線", transfer_en: "Transfer station for Songshan-Xindian Line", door_side: "right" },
        { code: "12", name_zh: "雙連", name_en: "Shuanglian", transfer_zh: "", transfer_en: "", door_side: "right" },
        { code: "13", name_zh: "民權西路", name_en: "Minquan W. Rd.", transfer_zh: "本站可轉乘中和新蘆線", transfer_en: "Transfer station for Zhonghe-Xinlu Line", door_side: "right" },
        { code: "14", name_zh: "圓山", name_en: "Yuanshan", transfer_zh: "", transfer_en: "", door_side: "right" },
        { code: "15", name_zh: "劍潭", name_en: "Jiantan", transfer_zh: "", transfer_en: "", door_side: "right" },
        { code: "16", name_zh: "士林", name_en: "Shilin", transfer_zh: "", transfer_en: "", door_side: "right" },
        { code: "17", name_zh: "芝山", name_en: "Zhishan", transfer_zh: "", transfer_en: "", door_side: "right" },
        { code: "18", name_zh: "明德", name_en: "Mingde", transfer_zh: "", transfer_en: "", door_side: "right" },
        { code: "19", name_zh: "石牌", name_en: "Shipai", transfer_zh: "", transfer_en: "", door_side: "right" },
        { code: "20", name_zh: "唭哩岸", name_en: "Qilian", transfer_zh: "", transfer_en: "", door_side: "right" },
        { code: "21", name_zh: "奇岩", name_en: "Qiyan", transfer_zh: "", transfer_en: "", door_side: "right" },
        { code: "22", name_zh: "北投", name_en: "Beitou", transfer_zh: "本站可轉乘新北投支線", transfer_en: "Transfer station for Xinbeitou Branch Line", door_side: "left" },
        { code: "23", name_zh: "復興崗", name_en: "Fuxinggang", transfer_zh: "", transfer_en: "", door_side: "right" },
        { code: "24", name_zh: "關渡", name_en: "Guandu", transfer_zh: "", transfer_en: "", door_side: "right" },
        { code: "25", name_zh: "竹圍", name_en: "Zhuwei", transfer_zh: "", transfer_en: "", door_side: "right" },
        { code: "26", name_zh: "紅樹林", name_en: "Hongshulin", transfer_zh: "本站可轉乘淡海輕軌", transfer_en: "Transfer station for Danhai LRT", door_side: "right" },
        { code: "27", name_zh: "淡水", name_en: "Tamsui", transfer_zh: "", transfer_en: "", door_side: "left" }
    ]
};

// Cookie Helpers
function getCookie(name) {
    const value = `; ${document.cookie}`;
    const parts = value.split(`; ${name}=`);
    if (parts.length === 2) return decodeURIComponent(parts.pop().split(';').shift());
    return null;
}

function setCookie(name, val) {
    document.cookie = `${name}=${encodeURIComponent(val)}; path=/; max-age=31536000`;
}

// Regex Tokenizer for Rich Text rendering (橘橘文字與綠綠箭頭混排 + 閃爍)
// Matches "\閃爍{...}" or "->", remaining is plain text.
function parseTokens(str) {
    const regex = /(\\閃爍\{[^\}]+\}|->)/g;
    const parts = str.split(regex);
    const tokens = [];
    for (let part of parts) {
        if (!part) continue;
        if (part.startsWith("\\閃爍{") && part.endsWith("}")) {
            const inner = part.slice(4, -1);
            if (inner === "->") {
                tokens.push({ type: "arrow", blink: true });
            } else {
                tokens.push({ type: "text", text: inner, blink: true });
            }
        } else if (part === "->") {
            tokens.push({ type: "arrow", blink: false });
        } else {
            tokens.push({ type: "text", text: part, blink: false });
        }
    }
    return tokens;
}

class MRTSimulator {
    constructor() {
        // Core Config & Operating States
        this.config = this.loadConfig();
        this.currentIdx = Math.min(8, this.config.stations.length - 1); // Default to R10 Taipei Main Station if possible
        this.destinationIdx = this.config.stations.length - 1; // Default to Tamsui terminal
        this.state = "RUNNING"; // RUNNING, ARRIVED
        this.direction = 0; // 0: 順行, 1: 逆行
        
        // Display Layout properties
        this.cols = this.config.display.panel_width || DEFAULT_CONFIG.display.panel_width;
        this.rows = 16;
        
        // Content area state machine
        this.contentState = "ROUTE"; // ROUTE, STATION_ZH, STATION_EN, TRANSFER_ZH, TRANSFER_EN
        this.previousContentState = "ROUTE";
        this.stateTimer = 0; // Number of frames remaining for the current content state
        this.scrollX = 0; // Horizontal scroll position for transfer marquee
        this.scrollDirection = -1; // Scrolling left
        this.holdTimer = 0; // For marquee end pausing
        
        // Transitions (upward scrolling)
        this.transitionProgress = 0; // 0 to 16 (in frames)
        this.transitionMax = 12; // Length of vertical scroll animation
        this.oldTokens = null;
        this.currentTokens = [];
        
        // Canvas Setup
        this.canvas = document.getElementById("ledCanvas");
        this.ctx = this.canvas.getContext("2d");
        this.canvas.width = this.cols * 5;
        this.canvas.height = 80;
        
        // Offscreen pixel buffer
        this.offscreenCanvas = document.createElement("canvas");
        this.offscreenCanvas.width = this.cols;
        this.offscreenCanvas.height = this.rows;
        this.offscreenCtx = this.offscreenCanvas.getContext("2d", { willReadFrequently: true });
        
        this.frameCount = 0;
        
        // Initialization
        this.initDOM();
        this.syncInputsFromConfig();
        this.updateDestinationSelect();
        this.updateStationSelector();
        this.renderRouteMap();
        this.renderStationTable();
        
        // Initialize tokens for the starting state
        this.currentTokens = this.getTokensForState(this.contentState);
        this.stateTimer = this.getDurationForState(this.contentState) * 60;
        
        // Animation loop
        this.animate = this.animate.bind(this);
        requestAnimationFrame(this.animate);
    }
    
    // Config Loader
    loadConfig() {
        try {
            // Attempt to load from Cookie
            let saved = getCookie("mrt_config");
            if (!saved) {
                // Fallback to localStorage
                saved = localStorage.getItem("mrt_config");
            }
            if (saved) {
                const parsed = JSON.parse(saved);
                // Basic validation: must have theme, route, display, stations
                if (parsed.theme && parsed.route && parsed.display && parsed.stations && parsed.stations.length > 0) {
                    if (!parsed.theme.left) parsed.theme.left = DEFAULT_CONFIG.theme.left;
                    if (!parsed.display.panel_width) parsed.display.panel_width = DEFAULT_CONFIG.display.panel_width;
                    return parsed;
                }
            }
        } catch (e) {
            console.error("Failed to load saved config:", e);
        }
        // Deep copy default config
        return JSON.parse(JSON.stringify(DEFAULT_CONFIG));
    }
    
    // Save Config
    saveConfig() {
        try {
            const dataStr = JSON.stringify(this.config);
            setCookie("mrt_config", dataStr);
            localStorage.setItem("mrt_config", dataStr);
        } catch (e) {
            console.error("Failed to save config:", e);
        }
    }
    
    // Bind DOM events
    initDOM() {
        // Status buttons (RUNNING vs ARRIVED)
        document.querySelectorAll(".state-btn").forEach(btn => {
            btn.addEventListener("click", (e) => {
                document.querySelectorAll(".state-btn").forEach(b => b.classList.remove("active"));
                e.currentTarget.classList.add("active");
                this.state = e.currentTarget.dataset.state;
                
                // Force state machine reset to ROUTE on manual status change
                this.transitionTo("ROUTE", true); 
                this.renderRouteMap();
            });
        });

        // Direction buttons (順行 vs 逆行)
        document.querySelectorAll(".direction-btn").forEach(btn => {
            btn.addEventListener("click", (e) => {
                document.querySelectorAll(".direction-btn").forEach(b => b.classList.remove("active"));
                e.currentTarget.classList.add("active");
                this.direction = parseInt(e.currentTarget.dataset.direction);
                
                // Set default destination when direction changes
                const lastIdx = this.config.stations.length - 1;
                this.destinationIdx = (this.direction === 0) ? lastIdx : 0;
                
                this.transitionTo("ROUTE", true);
                this.syncUI();
            });
        });
        
        // Destination selector
        this.destinationSelect = document.getElementById("destinationSelect");
        this.destinationSelect.addEventListener("change", (e) => {
            this.destinationIdx = parseInt(e.target.value);
            this.transitionTo("ROUTE", true);
            this.renderRouteMap();
        });
        
        // Colors
        this.colorLine = document.getElementById("colorLine");
        this.colorText = document.getElementById("colorText");
        this.colorArrow = document.getElementById("colorArrow");
        this.colorLeft = document.getElementById("colorLeft");
        
        const bindColor = (el, key) => {
            if (el) {
                el.addEventListener("input", (e) => {
                    this.config.theme[key] = e.target.value;
                });
            }
        };
        bindColor(this.colorLine, "line");
        bindColor(this.colorText, "text");
        bindColor(this.colorArrow, "arrow");
        bindColor(this.colorLeft, "left");
        
        // Route Info
        this.routeCode = document.getElementById("routeCode");
        this.routeZh = document.getElementById("routeZh");
        this.routeEn = document.getElementById("routeEn");
        
        const bindRoute = (el, key) => {
            el.addEventListener("input", (e) => {
                this.config.route[key] = e.target.value;
                this.renderRouteMap();
            });
        };
        bindRoute(this.routeCode, "code");
        bindRoute(this.routeZh, "name_zh");
        bindRoute(this.routeEn, "name_en");
        
        // Durations
        this.secRoute = document.getElementById("secRoute");
        this.secStationZh = document.getElementById("secStationZh");
        this.secStationEn = document.getElementById("secStationEn");
        this.secTransferHold = document.getElementById("secTransferHold");
        
        const bindDuration = (el, key) => {
            el.addEventListener("input", (e) => {
                let val = parseFloat(e.target.value);
                if (isNaN(val) || val < 0.5) val = 0.5;
                this.config.display[key] = val;
            });
        };
        bindDuration(this.secRoute, "sec_route");
        bindDuration(this.secStationZh, "sec_station_zh");
        bindDuration(this.secStationEn, "sec_station_en");
        bindDuration(this.secTransferHold, "sec_transfer_hold");
        
        // Speed slider
        this.speedSlider = document.getElementById("speedSlider");
        this.speedValue = document.getElementById("speedValue");
        this.speedSlider.addEventListener("input", (e) => {
            const speed = parseFloat(e.target.value);
            this.config.display.scroll_speed = speed;
            this.speedValue.textContent = `${speed.toFixed(1)} px`;
        });
        
        // Left Label Mode
        this.leftLabelMode = document.getElementById("leftLabelMode");
        this.leftLabelMode.addEventListener("change", (e) => {
            this.config.display.left_label_mode = e.target.value;
        });

        // Panel Width Config
        this.panelWidthInput = document.getElementById("panelWidth");
        if (this.panelWidthInput) {
            this.panelWidthInput.addEventListener("input", (e) => {
                let val = parseInt(e.target.value);
                if (isNaN(val) || val < 128) val = 128;
                if (val > 512) val = 512;
                this.config.display.panel_width = val;
                this.cols = val;
                this.offscreenCanvas.width = val;
                this.canvas.width = val * 5;
                this.transitionTo("ROUTE", true);
            });
        }

        // Fullscreen Mode Trigger
        const btnFullscreen = document.getElementById("btnFullscreen");
        const ledContainer = document.querySelector(".led-display-container");
        
        const enterFullscreen = () => {
            ledContainer.classList.add("fullscreen-canvas");
            document.body.classList.add("fullscreen-active");
            if (ledContainer.requestFullscreen) {
                ledContainer.requestFullscreen().catch(err => console.log("Fullscreen error:", err));
            }
            showFullscreenToast();
        };
        
        const exitFullscreen = () => {
            ledContainer.classList.remove("fullscreen-canvas");
            document.body.classList.remove("fullscreen-active");
            if (document.fullscreenElement) {
                document.exitFullscreen().catch(err => {});
            }
        };
        
        if (btnFullscreen) {
            btnFullscreen.addEventListener("click", (e) => {
                e.stopPropagation();
                enterFullscreen();
            });
        }
        
        document.addEventListener("fullscreenchange", () => {
            if (!document.fullscreenElement) {
                ledContainer.classList.remove("fullscreen-canvas");
                document.body.classList.remove("fullscreen-active");
            }
        });
        
        window.addEventListener("click", (e) => {
            if (ledContainer.classList.contains("fullscreen-canvas")) {
                if (e.target === btnFullscreen) return;
                const halfWidth = window.innerWidth / 2;
                if (e.clientX < halfWidth) {
                    this.handleLeftPress();
                } else {
                    this.handleRightPress();
                }
            }
        });
        
        window.addEventListener("keydown", (e) => {
            if (ledContainer.classList.contains("fullscreen-canvas")) {
                if (e.key === "ArrowLeft") {
                    this.handleLeftPress();
                } else if (e.key === "ArrowRight") {
                    this.handleRightPress();
                } else if (e.key === "Escape") {
                    exitFullscreen();
                }
            }
        });
        
        // Config Actions
        document.getElementById("btnResetConfig").addEventListener("click", () => {
            if (confirm("確定要重設為預設的淡水信義線組態嗎？")) {
                this.config = JSON.parse(JSON.stringify(DEFAULT_CONFIG));
                this.syncInputsFromConfig();
                this.currentIdx = Math.min(8, this.config.stations.length - 1);
                this.destinationIdx = this.config.stations.length - 1;
                this.updateDestinationSelect();
                this.updateStationSelector();
                this.renderRouteMap();
                this.renderStationTable();
                this.transitionTo("ROUTE", true);
            }
        });
        
        document.getElementById("btnSaveCookie").addEventListener("click", () => {
            this.saveConfig();
            alert("組態已成功儲存至 Cookie 與 LocalStorage！");
        });
        
        document.getElementById("btnExportJson").addEventListener("click", () => {
            const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(this.config, null, 2));
            const downloadAnchor = document.createElement("a");
            downloadAnchor.setAttribute("href", dataStr);
            downloadAnchor.setAttribute("download", `${this.config.route.name_en.toLowerCase().replace(/\s+/g, '-')}-config.json`);
            document.body.appendChild(downloadAnchor);
            downloadAnchor.click();
            downloadAnchor.remove();
        });
        
        const importBtn = document.getElementById("btnImportJson");
        importBtn.addEventListener("change", (e) => {
            const fileReader = new FileReader();
            if (e.target.files.length === 0) return;
            fileReader.onload = (event) => {
                try {
                    const parsed = JSON.parse(event.target.result);
                    if (parsed.theme && parsed.route && parsed.display && parsed.stations && parsed.stations.length > 0) {
                        this.config = parsed;
                        this.syncInputsFromConfig();
                        this.currentIdx = 0;
                        this.destinationIdx = this.config.stations.length - 1;
                        this.updateDestinationSelect();
                        this.updateStationSelector();
                        this.renderRouteMap();
                        this.renderStationTable();
                        this.transitionTo("ROUTE", true);
                        alert("JSON 組態匯入成功！");
                    } else {
                        alert("匯入失敗：JSON 格式不符！");
                    }
                } catch (err) {
                    alert("匯入失敗：解析 JSON 錯誤！");
                }
            };
            fileReader.readAsText(e.target.files[0]);
            // Clear value to allow same file uploading again
            importBtn.value = "";
        });
        
        // Add Station Button
        document.getElementById("btnAddStation").addEventListener("click", () => {
            const stations = this.config.stations;
            let nextNum = 1;
            if (stations.length > 0) {
                const lastCode = stations[stations.length - 1].code;
                const match = lastCode.match(/\d+/);
                if (match) nextNum = parseInt(match[0]) + 1;
            }
            const newCode = String(nextNum).padStart(2, '0');
            stations.push({
                code: newCode,
                name_zh: "新站名",
                name_en: "New Station",
                transfer_zh: "",
                transfer_en: "",
                door_side: "right"
            });
            this.renderStationTable();
            this.updateStationSelector();
            this.updateDestinationSelect();
            this.renderRouteMap();
        });
    }
    
    // Sync settings pane values with loaded configuration
    syncInputsFromConfig() {
        this.colorLine.value = this.config.theme.line;
        this.colorText.value = this.config.theme.text;
        this.colorArrow.value = this.config.theme.arrow;
        if (this.colorLeft) {
            this.colorLeft.value = this.config.theme.left || "#00e600";
        }
        
        this.routeCode.value = this.config.route.code;
        this.routeZh.value = this.config.route.name_zh;
        this.routeEn.value = this.config.route.name_en;
        
        this.secRoute.value = this.config.display.sec_route;
        this.secStationZh.value = this.config.display.sec_station_zh;
        this.secStationEn.value = this.config.display.sec_station_en;
        this.secTransferHold.value = this.config.display.sec_transfer_hold;
        
        this.speedSlider.value = this.config.display.scroll_speed;
        this.speedValue.textContent = `${this.config.display.scroll_speed.toFixed(1)} px`;
        this.leftLabelMode.value = this.config.display.left_label_mode;
        if (this.panelWidthInput) {
            this.panelWidthInput.value = this.config.display.panel_width || DEFAULT_CONFIG.display.panel_width;
        }

        // Sync direction buttons
        document.querySelectorAll(".direction-btn").forEach(btn => {
            btn.classList.toggle("active", parseInt(btn.dataset.direction) === this.direction);
        });
    }
    
    // Destination Dropdown updating
    updateDestinationSelect() {
        const select = this.destinationSelect;
        const currentVal = this.destinationIdx;
        select.innerHTML = "";
        
        this.config.stations.forEach((st, idx) => {
            const opt = document.createElement("option");
            opt.value = idx;
            opt.textContent = `${this.config.route.code}${st.code} ${st.name_zh} (${st.name_en})`;
            select.appendChild(opt);
        });
        
        // Restore value safely
        if (currentVal < this.config.stations.length) {
            select.value = currentVal;
            this.destinationIdx = currentVal;
        } else {
            select.value = this.config.stations.length - 1;
            this.destinationIdx = this.config.stations.length - 1;
        }
    }
    
    // Current Station Grid Buttons updating
    updateStationSelector() {
        const grid = document.getElementById("stationGrid");
        grid.innerHTML = "";
        
        this.config.stations.forEach((st, idx) => {
            const btn = document.createElement("button");
            btn.className = "btn station-btn";
            if (idx === this.currentIdx) btn.classList.add("active");
            btn.textContent = `${this.config.route.code}${st.code}`;
            btn.addEventListener("click", () => {
                document.querySelectorAll(".station-btn").forEach(b => b.classList.remove("active"));
                btn.classList.add("active");
                this.currentIdx = idx;
                this.transitionTo("ROUTE", true);
                this.renderRouteMap();
            });
            grid.appendChild(btn);
        });
    }
    
    // Station Editor Table rendering
    renderStationTable() {
        const tbody = document.getElementById("stationTableBody");
        tbody.innerHTML = "";
        
        this.config.stations.forEach((st, idx) => {
            const tr = document.createElement("tr");
            
            // 1. Code
            const tdCode = document.createElement("td");
            const inCode = document.createElement("input");
            inCode.type = "text";
            inCode.value = st.code;
            inCode.addEventListener("input", (e) => {
                st.code = e.target.value;
                this.renderRouteMap();
                this.updateStationSelector();
                this.updateDestinationSelect();
            });
            tdCode.appendChild(inCode);
            
            // 2. Zh Name
            const tdZh = document.createElement("td");
            const inZh = document.createElement("input");
            inZh.type = "text";
            inZh.value = st.name_zh;
            inZh.addEventListener("input", (e) => {
                st.name_zh = e.target.value;
                this.renderRouteMap();
                this.updateDestinationSelect();
            });
            tdZh.appendChild(inZh);
            
            // 3. En Name
            const tdEn = document.createElement("td");
            const inEn = document.createElement("input");
            inEn.type = "text";
            inEn.value = st.name_en;
            inEn.addEventListener("input", (e) => {
                st.name_en = e.target.value;
                this.renderRouteMap();
                this.updateDestinationSelect();
            });
            tdEn.appendChild(inEn);
            
            // 4. Transfer Zh
            const tdTransZh = document.createElement("td");
            const inTransZh = document.createElement("input");
            inTransZh.type = "text";
            inTransZh.value = st.transfer_zh;
            inTransZh.placeholder = "無 (選填)";
            inTransZh.addEventListener("input", (e) => {
                st.transfer_zh = e.target.value;
            });
            tdTransZh.appendChild(inTransZh);
            
            // 5. Transfer En
            const tdTransEn = document.createElement("td");
            const inTransEn = document.createElement("input");
            inTransEn.type = "text";
            inTransEn.value = st.transfer_en;
            inTransEn.placeholder = "None (optional)";
            inTransEn.addEventListener("input", (e) => {
                st.transfer_en = e.target.value;
            });
            tdTransEn.appendChild(inTransEn);
            
            // 6. Door Side
            const tdDoor = document.createElement("td");
            const selDoor = document.createElement("select");
            const optL = document.createElement("option");
            optL.value = "left";
            optL.textContent = "左側開門";
            const optR = document.createElement("option");
            optR.value = "right";
            optR.textContent = "右側開門";
            selDoor.appendChild(optL);
            selDoor.appendChild(optR);
            selDoor.value = st.door_side;
            selDoor.addEventListener("change", (e) => {
                st.door_side = e.target.value;
            });
            tdDoor.appendChild(selDoor);
            
            // 7. Operations (Delete)
            const tdOps = document.createElement("td");
            const btnDel = document.createElement("button");
            btnDel.className = "btn-action-delete";
            btnDel.textContent = "刪除";
            btnDel.addEventListener("click", () => {
                if (this.config.stations.length <= 1) {
                    alert("最少必須保留一個車站！");
                    return;
                }
                if (confirm(`確定要刪除 ${st.name_zh} 車站嗎？`)) {
                    this.config.stations.splice(idx, 1);
                    this.currentIdx = Math.min(this.currentIdx, this.config.stations.length - 1);
                    this.destinationIdx = Math.min(this.destinationIdx, this.config.stations.length - 1);
                    this.renderStationTable();
                    this.updateStationSelector();
                    this.updateDestinationSelect();
                    this.renderRouteMap();
                    this.transitionTo("ROUTE", true);
                }
            });
            tdOps.appendChild(btnDel);
            
            tr.appendChild(tdCode);
            tr.appendChild(tdZh);
            tr.appendChild(tdEn);
            tr.appendChild(tdTransZh);
            tr.appendChild(tdTransEn);
            tr.appendChild(tdDoor);
            tr.appendChild(tdOps);
            tbody.appendChild(tr);
        });
    }

    // Direction calculation
    getDirection() {
        return this.direction; // 0: 順行 (forward), 1: 逆行 (reverse)
    }

    // Route origin station
    getStartStation() {
        const dir = this.getDirection();
        return dir === 0 
            ? this.config.stations[0] 
            : this.config.stations[this.config.stations.length - 1];
    }
    
    // Destination station
    getTerminalStation() {
        return this.config.stations[this.destinationIdx];
    }
    
    // Helper to calculate target index (RUNNING state heading towards currentIdx)
    getNextStationIndex() {
        return this.currentIdx;
    }
    
    // State machine durations
    getDurationForState(state) {
        const d = this.config.display;
        switch (state) {
            case "ROUTE": return d.sec_route;
            case "STATION_ZH": return d.sec_station_zh;
            case "STATION_EN": return d.sec_station_en;
            case "TRANSFER_ZH":
            case "TRANSFER_EN":
                return d.sec_transfer_hold; // Marquees pause for this duration, dynamic logic in tick
            default: return 3.0;
        }
    }
    
    // Generates raw text query string matching the state pattern
    getRawTextForState(state) {
        const stations = this.config.stations;
        const cur = stations[this.currentIdx];
        const term = this.getTerminalStation();
        
        switch (state) {
            case "ROUTE":
                const dir = this.getDirection();
                const step = (dir === 0) ? 1 : -1;
                const termName = term.name_zh + "(終點站)";
                
                const startIdx = (dir === 0) ? 0 : stations.length - 1;
                const prevIdx = this.currentIdx - step;
                const nextIdx = this.currentIdx + step;

                const hasPrev = (prevIdx >= 0 && prevIdx < stations.length);
                const hasNext = (nextIdx >= 0 && nextIdx < stations.length);

                const prev = hasPrev ? stations[prevIdx] : null;
                const next = hasNext ? stations[nextIdx] : null;
                
                if (this.currentIdx == this.destinationIdx) {
                    // assert: hasPrev
                    if (this.state === "RUNNING") {
                        return `${prev.name_zh} \\閃爍{->} ${cur.name_zh} -> (終點站)`;
                    }
                    else {
                        return `${prev.name_zh} -> \\閃爍{${cur.name_zh}} -> (終點站)`;
                    }
                }
                
                if (!hasPrev) {
                    if (this.state === "RUNNING") {
                        return `不可設定起點站＋路途中(${cur.name_zh})`
                    }
                    else {
                        return `(起點站) -> \\閃爍{${cur.name_zh}} -> ${next.name_zh}`
                    }
                }

                if (this.state === "RUNNING") {
                    return `${prev.name_zh} \\閃爍{->} ${cur.name_zh} -> ${next.name_zh}`;
                }
                else {
                    return `${prev.name_zh} -> \\閃爍{${cur.name_zh}} -> ${next.name_zh}`;
                }

            case "STATION_ZH":
                if (this.state === "RUNNING") {
                    return `下一站：${cur.name_zh} ${this.config.route.code}${cur.code}`;
                } else {
                    return `${cur.name_zh} ${this.config.route.code}${cur.code}`;
                }
                
            case "STATION_EN":
                if (this.state === "RUNNING") {
                    return `Next: ${cur.name_en} ${this.config.route.code}${cur.code}`;
                } else {
                    return `${cur.name_en} ${this.config.route.code}${cur.code}`;
                }
                
            case "TRANSFER_ZH":
                return cur.transfer_zh || "";
                
            case "TRANSFER_EN":
                return cur.transfer_en || "";
                
            default:
                return "";
        }
    }
    
    getTokensForState(state) {
        const raw = this.getRawTextForState(state);
        return parseTokens(raw);
    }
    
    // State machine tick logic
    tickContentState() {
        const stations = this.config.stations;
        const nextIdx = this.getNextStationIndex();
        const targetStation = this.state === "RUNNING" ? stations[nextIdx] : stations[this.currentIdx];
        
        const hasTransfer = !!(targetStation && targetStation.transfer_zh && targetStation.transfer_en);
        
        // Handle transitions vertical scroll animation progress
        if (this.oldTokens) {
            this.transitionProgress++;
            if (this.transitionProgress >= this.transitionMax) {
                this.oldTokens = null;
            }
            return; // Pause countdown while transitioning
        }
        
        // Handles Marquee scroll state or count timers
        if (this.contentState === "TRANSFER_ZH" || this.contentState === "TRANSFER_EN") {
            const textWidth = measureTokenListWidth(this.offscreenCtx, this.currentTokens);
            const contentWidth = this.cols - 46 - this.lastRouteLabelWidth;
            
            if (textWidth <= contentWidth) {
                // Fits without scrolling
                this.scrollX = 0;
                this.stateTimer--;
                if (this.stateTimer <= 0) {
                    this.advanceState(hasTransfer);
                }
            } else {
                // Marquee scrolling logic
                if (this.holdTimer > 0) {
                    this.holdTimer--;
                    if (this.holdTimer <= 0) {
                        // Hold complete, move to next state
                        this.advanceState(hasTransfer);
                    }
                } else {
                    this.scrollX += this.scrollDirection * this.config.display.scroll_speed;
                    const limit = contentWidth - textWidth;
                    if (this.scrollX <= limit) {
                        this.scrollX = limit; // Keep aligned at right boundary
                        this.holdTimer = Math.round(this.config.display.sec_transfer_hold * 60); // Start pause timer
                    }
                }
            }
        } else {
            // General timed states
            this.stateTimer--;
            if (this.stateTimer <= 0) {
                this.advanceState(hasTransfer);
            }
        }
    }
    
    advanceState(hasTransfer) {
        let nextState = "ROUTE";
        switch (this.contentState) {
            case "ROUTE":
                nextState = "STATION_ZH";
                break;
            case "STATION_ZH":
                nextState = "STATION_EN";
                break;
            case "STATION_EN":
                nextState = hasTransfer ? "TRANSFER_ZH" : "ROUTE";
                break;
            case "TRANSFER_ZH":
                nextState = "TRANSFER_EN";
                break;
            case "TRANSFER_EN":
                nextState = "ROUTE";
                break;
        }
        this.transitionTo(nextState);
    }
    
    transitionTo(nextState, forceImmediate = false) {
        if (this.contentState === nextState && !forceImmediate) return;
        
        const isToTransfer = (nextState === "TRANSFER_ZH" || nextState === "TRANSFER_EN");
        const immediate = forceImmediate || isToTransfer;
        
        this.previousContentState = this.contentState;
        
        if (immediate) {
            // Immediate cut
            this.oldTokens = null;
            this.contentState = nextState;
            this.currentTokens = this.getTokensForState(nextState);
            this.stateTimer = this.getDurationForState(nextState) * 60;
            this.scrollX = 0;
            this.holdTimer = 0;
        } else {
            // Set up upward vertical scroll
            this.oldTokens = this.currentTokens;
            this.contentState = nextState;
            this.currentTokens = this.getTokensForState(nextState);
            this.stateTimer = this.getDurationForState(nextState) * 60;
            this.transitionProgress = 0;
            this.scrollX = 0;
            this.holdTimer = 0;
        }
    }
    
    // Draw Left indicator labels
    drawLeftLabel(ctx, mode, theme) {
        ctx.save();
        ctx.beginPath();
        ctx.rect(0, 0, 46, 16);
        ctx.clip();
        
        ctx.fillStyle = theme.bg;
        ctx.fillRect(0, 0, 46, 16);
        
        const leftColor = theme.left || "#00e600";
        
        if (mode === "time") {
            const now = new Date();
            const hrs = String(now.getHours()).padStart(2, '0');
            const mins = String(now.getMinutes()).padStart(2, '0');
            
            ctx.fillStyle = leftColor;
            ctx.font = "12px Cubic11, monospace";
            ctx.textBaseline = "top";
            
            const wHrs = ctx.measureText(hrs).width;
            const wMins = ctx.measureText(mins).width;
            const colonWidth = 6;
            const totalW = wHrs + colonWidth + wMins;
            const startX = Math.round((46 - totalW) / 2);
            
            // Draw hours
            ctx.fillText(hrs, startX, 2);
            
            // Draw minutes
            ctx.fillText(mins, startX + wHrs + colonWidth, 2);
            
            // Draw custom pixel colon (flashing)
            const showColon = (this.frameCount % 60 < 30);
            if (showColon) {
                const colonX = startX + wHrs + Math.round((colonWidth - 2) / 2);
                ctx.fillRect(colonX, 5, 2, 2);
                ctx.fillRect(colonX, 9, 2, 2);
            }
        } else {
            // Door mode cycles three states: 本側開門 (0s - 2.5s), Exit side (2.5s - 5s), arrows animation (5s - 7.5s)
            const subState = Math.floor(this.frameCount / 150) % 3;
            ctx.font = "12px Cubic11, monospace";
            ctx.textBaseline = "top";
            
            if (subState === 0) {
                ctx.fillStyle = leftColor;
                const text = "本側開門";
                const w = ctx.measureText(text).width;
                ctx.fillText(text, Math.round((46 - w) / 2), 2);
            } else if (subState === 1) {
                ctx.fillStyle = leftColor;
                const text = "Exit side";
                const w = ctx.measureText(text).width;
                ctx.fillText(text, Math.round((46 - w) / 2), 2);
            } else {
                // Custom pixel-drawn outward door opening indicators using leftColor
                ctx.strokeStyle = leftColor;
                ctx.lineWidth = 1;
                const midX = 23;
                
                // Center dividing line
                ctx.beginPath();
                ctx.moveTo(midX, 2);
                ctx.lineTo(midX, 14);
                ctx.stroke();
                
                const animFrame = Math.floor((this.frameCount % 60) / 20); // 0, 1, 2
                const offset = animFrame * 4;
                if (offset > 0) {
                    ctx.beginPath();
                    // Left Arrow
                    ctx.moveTo(midX - offset + 2, 4);
                    ctx.lineTo(midX - offset - 2, 8);
                    ctx.lineTo(midX - offset + 2, 12);
                    // Right Arrow
                    ctx.moveTo(midX + offset - 2, 4);
                    ctx.lineTo(midX + offset + 2, 8);
                    ctx.lineTo(midX + offset - 2, 12);
                    ctx.stroke();
                }
            }
        }
        ctx.restore();
    }
    
    // Draw Route label box on the right
    drawRouteLabel(ctx, routeCode, destName, themeColor) {
        ctx.save();
        ctx.font = "12px Cubic11, monospace";
        ctx.textBaseline = "top";
        
        const codeW = ctx.measureText(routeCode).width;
        const destW = ctx.measureText(destName).width;
        
        const subBoxW = codeW + 4;
        const mainBoxW = subBoxW + destW + 9;
        
        const startX = this.cols - mainBoxW - 1;
        const startY = 1;
        
        // Large box outline
        ctx.strokeStyle = themeColor;
        ctx.lineWidth = 1;
        ctx.strokeRect(startX, startY, mainBoxW, 14);
        
        // Sub-box (route code)
        const subBoxX = startX + 2;
        const subBoxY = startY + 1;
        ctx.strokeRect(subBoxX, subBoxY, subBoxW, 12);
        
        // Route character text
        ctx.fillStyle = themeColor;
        ctx.fillText(routeCode, subBoxX + 2, subBoxY + 1);
        
        // Destination station text
        const destX = subBoxX + subBoxW + 3;
        const destY = startY + 2;
        ctx.fillText(destName, destX, destY);
        
        ctx.restore();
        return mainBoxW + 2; // return width occupied
    }
    
    // Main offscreen renderer
    repaintOffscreen() {
        const theme = this.config.theme;
        
        // 1. Reset background
        this.offscreenCtx.fillStyle = theme.bg;
        this.offscreenCtx.fillRect(0, 0, this.cols, this.rows);
        
        // 2. Draw Route label on the right first to get content area right margin
        const term = this.getTerminalStation();
        const destName = term ? term.name_zh : "";
        this.lastRouteLabelWidth = this.drawRouteLabel(
            this.offscreenCtx, 
            this.config.route.code, 
            destName, 
            theme.line
        );
        
        // 3. Draw Left label
        this.drawLeftLabel(this.offscreenCtx, this.config.display.left_label_mode, theme);
        
        // 4. Draw content (with vertical scroll transition / clip / horizontal centering for non-scrolling content)
        this.offscreenCtx.save();
        
        const clipX = 46;
        const contentWidth = this.cols - 46 - this.lastRouteLabelWidth;
        
        // Helper to check if a token list fits and should center
        const shouldCenter = (state, tokens) => {
            if (state === "TRANSFER_ZH" || state === "TRANSFER_EN") {
                const textWidth = measureTokenListWidth(this.offscreenCtx, tokens);
                return textWidth <= contentWidth;
            }
            return true; // ROUTE, STATION_ZH, STATION_EN always center
        };
        
        this.offscreenCtx.beginPath();
        this.offscreenCtx.rect(clipX, 0, contentWidth, 16);
        this.offscreenCtx.clip();
        
        if (this.oldTokens) {
            // Scroll transition active
            const offset = (this.transitionProgress / this.transitionMax) * 16;
            
            // Draw old state shifting up out of screen
            let xOld = clipX;
            if (shouldCenter(this.previousContentState, this.oldTokens)) {
                const w = measureTokenListWidth(this.offscreenCtx, this.oldTokens);
                xOld = clipX + Math.max(0, Math.round((contentWidth - w) / 2));
            }
            drawTokenList(this.offscreenCtx, this.oldTokens, xOld, 2 - offset, this.frameCount, theme.arrow, theme.text);
            
            // Draw new state rolling in from bottom
            let xNew = clipX;
            if (shouldCenter(this.contentState, this.currentTokens)) {
                const w = measureTokenListWidth(this.offscreenCtx, this.currentTokens);
                xNew = clipX + Math.max(0, Math.round((contentWidth - w) / 2));
            }
            drawTokenList(this.offscreenCtx, this.currentTokens, xNew, 18 - offset, this.frameCount, theme.arrow, theme.text);
        } else {
            // Static content / horizontal marquee
            let xDraw = clipX + this.scrollX;
            if (shouldCenter(this.contentState, this.currentTokens)) {
                const w = measureTokenListWidth(this.offscreenCtx, this.currentTokens);
                xDraw = clipX + Math.max(0, Math.round((contentWidth - w) / 2));
            }
            drawTokenList(this.offscreenCtx, this.currentTokens, xDraw, 2, this.frameCount, theme.arrow, theme.text);
        }
        
        this.offscreenCtx.restore();
    }
    
    // Paint pixels from offscreen canvas onto the main canvas
    drawLEDMatrix() {
        const theme = this.config.theme;
        const cellW = this.canvas.width / this.cols;
        const cellH = this.canvas.height / this.rows;
        const radius = Math.min(cellW, cellH) * 0.4;
        
        // Background
        this.ctx.fillStyle = "#050508";
        this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
        
        const imgData = this.offscreenCtx.getImageData(0, 0, this.cols, this.rows).data;
        
        // Target colors vector definition for cosine similarity matching
        const targets = [
            { key: "text", hex: theme.text, rgb: parseHex(theme.text) },
            { key: "arrow", hex: theme.arrow, rgb: parseHex(theme.arrow) },
            { key: "line", hex: theme.line, rgb: parseHex(theme.line) },
            { key: "left", hex: theme.left || "#00e600", rgb: parseHex(theme.left || "#00e600") }
        ];
        
        for (let t of targets) {
            t.len = Math.sqrt(t.rgb.r * t.rgb.r + t.rgb.g * t.rgb.g + t.rgb.b * t.rgb.b);
        }
        
        const glowOpacity = 0.25;
        const themeGlows = {
            text: `rgba(${targets[0].rgb.r}, ${targets[0].rgb.g}, ${targets[0].rgb.b}, ${glowOpacity})`,
            arrow: `rgba(${targets[1].rgb.r}, ${targets[1].rgb.g}, ${targets[1].rgb.b}, ${glowOpacity})`,
            line: `rgba(${targets[2].rgb.r}, ${targets[2].rgb.g}, ${targets[2].rgb.b}, ${glowOpacity})`,
            left: `rgba(${targets[3].rgb.r}, ${targets[3].rgb.g}, ${targets[3].rgb.b}, ${glowOpacity})`
        };
        
        this.ctx.globalCompositeOperation = "source-over";
        
        for (let x = 0; x < this.cols; x++) {
            for (let y = 0; y < this.rows; y++) {
                const idx = (y * this.cols + x) * 4;
                const r = imgData[idx];
                const g = imgData[idx + 1];
                const b = imgData[idx + 2];
                const a = imgData[idx + 3];
                const isOn = (a > 128 && (r > 30 || g > 30 || b > 30));
                
                const cx = x * cellW + cellW / 2;
                const cy = y * cellH + cellH / 2;
                
                if (isOn) {
                    // Match pixel to closest theme color vector using Cosine Similarity (Dot Product / len)
                    let bestTarget = targets[0];
                    let maxCos = -1;
                    
                    for (let t of targets) {
                        if (t.len === 0) continue;
                        const dot = r * t.rgb.r + g * t.rgb.g + b * t.rgb.b;
                        const cos = dot / t.len;
                        if (cos > maxCos) {
                            maxCos = cos;
                            bestTarget = t;
                        }
                    }
                    
                    const litColor = bestTarget.hex;
                    const glowColor = themeGlows[bestTarget.key];
                    
                    // Draw outer LED Glow circle
                    this.ctx.fillStyle = glowColor;
                    this.ctx.beginPath();
                    this.ctx.arc(cx, cy, radius * 2.0, 0, Math.PI * 2);
                    this.ctx.fill();
                    
                    // Draw base Lit LED bulb
                    this.ctx.fillStyle = litColor;
                    this.ctx.beginPath();
                    this.ctx.arc(cx, cy, radius, 0, Math.PI * 2);
                    this.ctx.fill();
                    
                    // Draw white hot core
                    this.ctx.fillStyle = "#ffffff";
                    this.ctx.beginPath();
                    this.ctx.arc(cx, cy, radius * 0.4, 0, Math.PI * 2);
                    this.ctx.fill();
                } else {
                    // Draw Unlit LED outline
                    this.ctx.fillStyle = "#110b05";
                    this.ctx.beginPath();
                    this.ctx.arc(cx, cy, radius * 0.7, 0, Math.PI * 2);
                    this.ctx.fill();
                }
            }
        }
    }
    
    // Top visual indicator route map rendering
    renderRouteMap() {
        const container = document.getElementById("routeStationsContainer");
        container.innerHTML = "";
        
        // Dynamically style the route connector line color
        const routeLine = document.querySelector(".route-line");
        if (routeLine) {
            routeLine.style.backgroundColor = this.config.theme.line;
            routeLine.style.boxShadow = `0 0 10px ${this.config.theme.line}`;
        }
        
        const step = (this.direction === 0) ? 1 : -1;
        const departedIdx = this.currentIdx - step;
        const startIdx = (this.direction === 0) ? 0 : this.config.stations.length - 1;
        
        this.config.stations.forEach((st, idx) => {
            const node = document.createElement("div");
            node.className = "station-node";
            
            const isCurrent = (this.state === "ARRIVED" && idx === this.currentIdx) || 
                              (this.state === "RUNNING" && idx === departedIdx);
            const isNext = (this.state === "RUNNING" && idx === this.currentIdx);
            
            // Visited coloring depends on flow direction
            let isVisited = false;
            if (this.direction === 0) {
                isVisited = (this.state === "ARRIVED") ? (idx < this.currentIdx) : (idx < departedIdx);
            } else {
                isVisited = (this.state === "ARRIVED") ? (idx > this.currentIdx) : (idx > departedIdx);
            }
            
            if (idx === this.currentIdx) node.classList.add("current-node");
            
            // LED circle node
            const led = document.createElement("div");
            led.className = "station-led";
            if (isCurrent) {
                led.classList.add("current");
                led.style.backgroundColor = this.config.theme.line;
                led.style.boxShadow = `0 0 10px ${this.config.theme.line}`;
            } else if (isNext) {
                led.classList.add("next");
                led.style.backgroundColor = "#ffc107";
                led.style.boxShadow = "0 0 8px #ffc107";
            } else if (isVisited) {
                led.classList.add("visited");
                led.style.backgroundColor = "#28a745";
                led.style.boxShadow = "0 0 6px #28a745";
            } else {
                led.style.backgroundColor = "#3b3e4f";
                led.style.boxShadow = "none";
            }
            
            // Click to navigate current station easily
            led.addEventListener("click", () => {
                this.currentIdx = idx;
                this.transitionTo("ROUTE", true);
                this.renderRouteMap();
                this.updateStationSelector();
            });
            
            // Node labels
            const code = document.createElement("span");
            code.className = "station-code";
            code.textContent = `${this.config.route.code}${st.code}`;
            
            const name = document.createElement("span");
            name.className = "station-name-zh";
            
            // Add Start / End labels
            let suffix = "";
            if (idx === startIdx) suffix = " (起點站)";
            else if (idx === this.destinationIdx) suffix = " (終點站)";
            name.textContent = st.name_zh + suffix;
            
            node.appendChild(code);
            node.appendChild(led);
            node.appendChild(name);
            
            // Add transfer badges if available
            if (st.transfer_zh) {
                const badgeContainer = document.createElement("div");
                badgeContainer.className = "transfer-badge-container";
                
                const dot = document.createElement("div");
                dot.className = "transfer-dot";
                dot.style.backgroundColor = "#6c757d"; // standard transfer gray
                
                const txt = document.createElement("span");
                txt.className = "transfer-text";
                txt.textContent = "轉乘";
                
                badgeContainer.appendChild(dot);
                badgeContainer.appendChild(txt);
                node.appendChild(badgeContainer);
            }
            
            container.appendChild(node);
        });
        
        // Scroll map wrapper to keep active station centered
        const wrapper = document.getElementById("routeMapWrapper");
        const activeNode = container.children[this.currentIdx];
        if (activeNode) {
            const scrollPos = activeNode.offsetLeft - wrapper.offsetWidth / 2 + activeNode.offsetWidth / 2;
            wrapper.scrollTo({ left: scrollPos, behavior: 'smooth' });
        }
    }
    
    // Sync blink and hardware door panel indicator lights
    updateDoorIndicators() {
        const cur = this.config.stations[this.currentIdx];
        if (!cur) return;
        
        const isLeftOpen = (cur.door_side === "left" && this.state === "ARRIVED");
        const isRightOpen = (cur.door_side === "right" && this.state === "ARRIVED");
        
        const flashSlow = Math.floor(this.frameCount / 30) % 2 === 0;
        
        // Left Panel
        const leftArrows = document.getElementById("leftArrows");
        const leftWarn = document.getElementById("leftWarn");
        if (leftArrows) leftArrows.classList.toggle("active", isLeftOpen && flashSlow);
        if (leftWarn) leftWarn.classList.toggle("active", false);
        
        // Right Panel
        const rightArrows = document.getElementById("rightArrows");
        const rightWarn = document.getElementById("rightWarn");
        if (rightArrows) rightArrows.classList.toggle("active", isRightOpen && flashSlow);
        if (rightWarn) rightWarn.classList.toggle("active", false);
    }
    
    // Fullscreen Navigation Press Actions (Unified direction-aware press logic)
    handleLeftPress() {
        this.navigate(1); // 1: 逆行 Outbound
    }
    
    handleRightPress() {
        this.navigate(0); // 0: 順行 Inbound
    }

    navigate(targetDir) {
        const lastIdx = this.config.stations.length - 1;
        
        // If target direction is different from current direction, switch toggle and stop at currentIdx
        if (this.direction !== targetDir) {
            this.direction = targetDir;
            this.state = "ARRIVED";
            this.transitionTo("ROUTE", true);
            this.syncUI();
            return;
        }
        
        const step = (this.direction === 0) ? 1 : -1;
        
        if (this.state === "ARRIVED") {
            // Start running towards next station
            const nextIdx = this.currentIdx + step;
            if (nextIdx >= 0 && nextIdx <= lastIdx) {
                this.currentIdx = nextIdx;
                this.state = "RUNNING";
                this.transitionTo("ROUTE", true);
                this.syncUI();
            }
        } else {
            // We were RUNNING towards currentIdx, so arrive at currentIdx
            this.state = "ARRIVED";
            this.transitionTo("ROUTE", true);
            this.syncUI();
        }
    }
    
    syncUI() {
        // Sync status buttons
        document.querySelectorAll(".state-btn").forEach(btn => {
            btn.classList.toggle("active", btn.dataset.state === this.state);
        });

        // Sync direction buttons
        document.querySelectorAll(".direction-btn").forEach(btn => {
            btn.classList.toggle("active", parseInt(btn.dataset.direction) === this.direction);
        });
        
        // Sync destination select dropdown
        if (this.destinationSelect) {
            this.destinationSelect.value = this.destinationIdx;
        }
        
        // Sync station selector grid buttons
        document.querySelectorAll(".station-btn").forEach((btn, idx) => {
            btn.classList.toggle("active", idx === this.currentIdx);
        });
        
        // Re-render route maps
        this.renderRouteMap();
    }
    
    // Core game tick logic
    animate() {
        this.frameCount++;
        
        // Tick states machine
        this.tickContentState();
        
        // Render Offscreen image
        this.repaintOffscreen();
        
        // Render on main Canvas LED Grid
        this.drawLEDMatrix();
        
        // Flashing door arrows
        this.updateDoorIndicators();
        
        requestAnimationFrame(this.animate);
    }
}

// Utility Hex parser
function parseHex(hexStr) {
    if (!hexStr) return { r: 0, g: 0, b: 0 };
    const hex = hexStr.replace("#", "");
    return {
        r: parseInt(hex.substring(0, 2), 16) || 0,
        g: parseInt(hex.substring(2, 4), 16) || 0,
        b: parseInt(hex.substring(4, 6), 16) || 0
    };
}

// Fullscreen Guideline Toast
function showFullscreenToast() {
    const existing = document.getElementById("fullscreen-toast");
    if (existing) existing.remove();
    
    const toast = document.createElement("div");
    toast.id = "fullscreen-toast";
    toast.innerHTML = `
        <div style="font-weight: bold; font-size: 14px; margin-bottom: 4px;">全螢幕模式已開啟</div>
        <div style="font-size: 12px; color: #bbb; line-height: 1.4;">
            點擊左側 / 按左鍵：往左行駛 (Running &harr; Arrived)<br>
            點擊右側 / 按右鍵：往右行駛 (Running &harr; Arrived)<br>
            按 ESC 鍵：退出全螢幕
        </div>
    `;
    
    Object.assign(toast.style, {
        position: "fixed",
        bottom: "20px",
        left: "50%",
        transform: "translateX(-50%)",
        backgroundColor: "rgba(10, 11, 16, 0.9)",
        color: "#ffffff",
        padding: "10px 20px",
        borderRadius: "8px",
        border: "1px solid rgba(255, 255, 255, 0.08)",
        zIndex: "10000",
        fontFamily: "system-ui, sans-serif",
        textAlign: "center",
        pointerEvents: "none",
        transition: "opacity 0.5s ease",
        boxShadow: "0 10px 30px rgba(0,0,0,0.5)"
    });
    
    document.body.appendChild(toast);
    
    setTimeout(() => {
        toast.style.opacity = "0";
        setTimeout(() => toast.remove(), 500);
    }, 4000);
}

// Draw list of tokens with color styling
function drawTokenList(ctx, tokens, x, y, frameCount, arrowColor, textColor) {
    let currentX = x;
    ctx.font = "12px Cubic11, monospace";
    ctx.textBaseline = "top";
    
    // 333ms blink phase (20 frames at 60fps)
    const isBlinkOn = Math.floor(frameCount / 20) % 2 === 0;
    
    for (let t of tokens) {
        if (t.type === "text") {
            ctx.fillStyle = textColor;
            const drawText = !t.blink || isBlinkOn;
            if (drawText) {
                ctx.fillText(t.text, Math.round(currentX), y);
            }
            // Always step coordinate whether visible or not
            currentX += ctx.measureText(t.text).width;
        } else if (t.type === "arrow") {
            const drawArrow = !t.blink || isBlinkOn;
            if (drawArrow) {
                ctx.strokeStyle = arrowColor;
                ctx.lineWidth = 1;
                ctx.beginPath();
                const ax = currentX;
                // Draw dynamic green pixel double-chevron (chevron width: 10px, total block spacing: 12px)
                // Left Chevron
                ctx.moveTo(ax + 2, y + 2);
                ctx.lineTo(ax + 6, y + 6);
                ctx.lineTo(ax + 2, y + 10);
                // Right Chevron
                ctx.moveTo(ax + 6, y + 2);
                ctx.lineTo(ax + 10, y + 6);
                ctx.lineTo(ax + 6, y + 10);
                ctx.stroke();
            }
            currentX += 12; // arrow segment width
        }
    }
}

// Measure total width of token strings
function measureTokenListWidth(ctx, tokens) {
    let w = 0;
    ctx.font = "12px Cubic11, monospace";
    for (let t of tokens) {
        if (t.type === "text") {
            w += ctx.measureText(t.text).width;
        } else if (t.type === "arrow") {
            w += 12;
        }
    }
    return w;
}

// Start simulation when the browser is ready
document.fonts.ready.then(() => {
    window.app = new MRTSimulator();
});
