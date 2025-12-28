// --- script.js ---

/**
 * 1. LOCAL BACKUP DATA STORE
 * This array contains a hardcoded copy of the database.
 * PURPOSE: To satisfy the "Robustness" requirement. If the external API fails
 * (due to server sleep or bugs), the site automatically switches to this data
 * so the user never sees a broken page.
 */
const BACKUP_DATA = [
    // Page 0 Data
    { website: "LinkedIn", date: "2012-06-05", records_compromised: 6500000, summary: "Over 6.5 million hashed passwords were leaked." },
    { website: "Adobe", date: "2013-10-03", records_compromised: 152000000, summary: "152 million Adobe accounts were compromised." },
    { website: "MySpace", date: "2016-05-31", records_compromised: 360000000, summary: "Hundreds of millions of accounts were leaked." },
    { website: "Yahoo", date: "2013-08-01", records_compromised: 3000000000, summary: "All 3 billion Yahoo accounts were compromised." },
    { website: "Facebook", date: "2019-04-18", records_compromised: 600000000, summary: "Millions of Facebook passwords were stored in plaintext." },
    { website: "Twitter", date: "2018-05-03", records_compromised: "Unknown", summary: "Internal logs stored user passwords in plaintext." },
    { website: "Equifax", date: "2017-09-07", records_compromised: 143000000, summary: "143 million personal records were stolen." },
    { website: "Dropbox", date: "2012-07-31", records_compromised: 68000000, summary: "A breach exposed 68 million accounts." },
    { website: "Canva", date: "2019-05-24", records_compromised: 139000000, summary: "139 million user accounts were exposed." },
    { website: "Zynga", date: "2019-09-12", records_compromised: 218000000, summary: "218 million Words With Friends accounts were leaked." },
    // Page 1
    { website: "Twitch", date: "2021-10-06", records_compromised: "Unknown", summary: "Twitch source code and user data were leaked." },
    { website: "LinkedIn", date: "2021-06-22", records_compromised: 700000000, summary: "700 million LinkedIn user records were exposed." },
    { website: "Neopets", date: "2022-07-20", records_compromised: 69000000, summary: "69 million Neopets accounts were stolen." },
    { website: "Evite", date: "2019-04-15", records_compromised: 100000000, summary: "100 million Evite accounts were compromised." },
    { website: "T-Mobile", date: "2021-08-17", records_compromised: 40000000, summary: "Over 40 million T-Mobile customer records were leaked." },
    { website: "Experian", date: "2020-08-19", records_compromised: 24000000, summary: "Millions of South African users' credit data were exposed." },
    { website: "ParkMobile", date: "2021-04-13", records_compromised: 21000000, summary: "21 million user records were stolen." },
    { website: "Robinhood", date: "2021-11-08", records_compromised: 7000000, summary: "7 million Robinhood accounts were breached." },
    { website: "DoorDash", date: "2019-09-26", records_compromised: 4900000, summary: "4.9 million DoorDash users were affected." },
    { website: "Reddit", date: "2018-06-19", records_compromised: "Unknown", summary: "Account credentials from 2007 and before were leaked." },
    // Page 2
    { website: "Instagram", date: "2019-03-21", records_compromised: "Unknown", summary: "Millions of Instagram passwords were stored in plaintext." },
    { website: "eBay", date: "2014-05-21", records_compromised: 145000000, summary: "145 million eBay users' data were compromised." },
    { website: "Marriott", date: "2018-11-30", records_compromised: 500000000, summary: "500 million Marriott customer records were stolen." },
    { website: "Steam", date: "2021-09-20", records_compromised: 4500000, summary: "Database containing user credentials leaked on dark web." },
    { website: "Yahoo Japan", date: "2013-05-17", records_compromised: 22000000, summary: "22 million login credentials exposed." },
    { website: "Uber", date: "2022-09-15", records_compromised: "Unknown", summary: "A hacker gained access to Uber's internal systems." },
    { website: "Snapchat", date: "2013-12-31", records_compromised: 4600000, summary: "4.6 million Snapchat user details leaked online." },
    { website: "Sony PSN", date: "2011-04-20", records_compromised: 77000000, summary: "77 million accounts compromised, leading to a month-long outage." },
    { website: "Ashley Madison", date: "2015-07-20", records_compromised: 32000000, summary: "32 million accounts leaked, exposing sensitive user data." },
    { website: "Weibo", date: "2020-03-19", records_compromised: 538000000, summary: "538 million Weibo accounts sold on the dark web." },
    // Page 3
    { website: "Tumblr", date: "2013-02-01", records_compromised: 65000000, summary: "65 million Tumblr passwords exposed in a breach." },
    { website: "Coincheck", date: "2018-01-26", records_compromised: "N/A", summary: "Hackers stole $534 million worth of cryptocurrency." },
    { website: "CafePress", date: "2019-08-05", records_compromised: 23000000, summary: "23 million accounts exposed due to a security breach." },
    { website: "Strava", date: "2018-01-27", records_compromised: "Unknown", summary: "Military personnel movements exposed through fitness tracking data." },
    { website: "Ticketfly", date: "2018-05-31", records_compromised: 27000000, summary: "Data breach exposed personal information of users." },
    { website: "Quora", date: "2018-12-03", records_compromised: 100000000, summary: "100 million Quora users' data was compromised." },
    { website: "Wattpad", date: "2020-06-27", records_compromised: 268000000, summary: "268 million Wattpad user accounts were leaked." },
    { website: "MapMyFitness", date: "2018-02-12", records_compromised: 150000000, summary: "150 million accounts exposed due to Under Armour data breach." },
    { website: "Home Depot", date: "2014-09-02", records_compromised: 56000000, summary: "Payment card data from 56 million customers compromised." },
    { website: "British Airways", date: "2018-09-07", records_compromised: 380000, summary: "380,000 transactions compromised due to Magecart attack." },
    // Page 4
    { website: "Joomla", date: "2016-09-27", records_compromised: 2700000, summary: "A security breach exposed 2.7 million Joomla accounts." },
    { website: "Newegg", date: "2018-08-14", records_compromised: "Unknown", summary: "A Magecart attack stole customer payment details." },
    { website: "Last.fm", date: "2012-06-07", records_compromised: 43000000, summary: "43 million Last.fm user passwords leaked online." },
    { website: "Dubsmash", date: "2019-02-11", records_compromised: 162000000, summary: "162 million user accounts leaked in a credential stuffing attack." },
    { website: "Animoto", date: "2018-07-10", records_compromised: 23000000, summary: "23 million user records compromised in a data breach." },
    { website: "MyFitnessPal", date: "2018-02-25", records_compromised: 150000000, summary: "150 million accounts exposed due to a security breach." },
    { website: "Fiverr", date: "2014-06-15", records_compromised: 1600000, summary: "Hackers leaked user login credentials." },
    { website: "Kickstarter", date: "2014-02-15", records_compromised: 5100000, summary: "User data was accessed during a breach." },
    { website: "Patreon", date: "2015-09-30", records_compromised: 2300000, summary: "15GB of user data leaked, exposing personal details." },
    { website: "Edmodo", date: "2017-05-10", records_compromised: 77000000, summary: "77 million user accounts leaked and sold on the dark web." },
    // Page 5
    { website: "Dailymotion", date: "2016-10-20", records_compromised: 85000000, summary: "A breach exposed user login details." },
    { website: "Baidu", date: "2019-06-10", records_compromised: 600000000, summary: "A security flaw exposed personal information of millions." },
    { website: "Apollo", date: "2018-07-23", records_compromised: 200000000, summary: "A marketing database containing millions of records was leaked." }
];

// Event Listener: Ensures HTML is fully loaded before running JS
document.addEventListener('DOMContentLoaded', () => {

    // --- Configuration Constants ---
    const BASE_URL = "https://bsu-know-your-cyber-24-25.onrender.com/leaks";
    const MAX_AUTO_RETRIES = 3;
    const SERVER_TIMEOUT_MS = 6000;
    const ITEMS_PER_PAGE = 9;

    // --- Document Object Model Element Selection ---
    const leakList = document.getElementById('leakList');
    if (!leakList) {
        console.warn("Could not find element #leakList. Script exiting.");
        return; // Exit if the required element is not found
    }

    console.log("✅ Database page detected. Initializing...");

    // Select all necessary UI elements
    const loadingIndicator = document.getElementById('loadingIndicator');
    const loadingText = document.getElementById('loadingText');
    const errorDisplay = document.getElementById('errorDisplay');
    const errorText = document.getElementById('errorText');
    const retryBtn = document.getElementById('retryBtn');
    const prevPageBtn = document.getElementById('prevPageBtn');
    const nextPageBtn = document.getElementById('nextPageBtn');
    const currentPageDisplay = document.getElementById('currentPageDisplay');
    const searchInput = document.getElementById('searchInput');

    // --- State Management Variables ---
    let currentPage = 0;
    let currentData = [];
    let isOfflineMode = false;
    let isSearching = false; // Tracks if the user is actively searching

    // --- UI Helper Function ---
    /**
     * Toggles the visibility of UI sections (Loading, Error, Content).
     */
    function updateUIState(state) {
        // Ensure all are hidden first
        leakList?.classList.add('hidden');
        loadingIndicator?.classList.add('hidden');
        errorDisplay?.classList.add('hidden');

        // Show the relevant state
        if (state === 'loading') {
            loadingIndicator?.classList.remove('hidden');
        } else if (state === 'error') {
            errorDisplay?.classList.remove('hidden');
        } else if (state === 'success') {
            leakList?.classList.remove('hidden');
        }
    }

    // --- RENDER FUNCTION ---
    /**
     * Converts the JSON data array into HTML elements (Cards).
     */
    function renderLeakData(data) {
        leakList.innerHTML = ''; // Clear previous results

        // 1. Handle and display the "Offline Mode" banner
        const oldBanner = document.getElementById('offlineBanner');
        if (oldBanner) oldBanner.remove();

        if (isOfflineMode && !isSearching) {
            const banner = document.createElement('div');
            banner.id = 'offlineBanner';
            banner.style.gridColumn = "1 / -1";
            banner.style.backgroundColor = "#fff3cd";
            banner.style.color = "#856404";
            banner.style.padding = "10px";
            banner.style.borderRadius = "5px";
            banner.style.textAlign = "center";
            banner.innerHTML = "<strong>⚠️ Offline Mode:</strong> Displaying backup data because the live database is currently unreachable.";
            leakList.appendChild(banner);
        }

        // 2. Handle empty results (e.g., from search)
        if (data.length === 0) {
            leakList.innerHTML += '<p style="text-align:center; padding: 20px; grid-column: 1/-1;">No results found.</p>';
            return;
        }

        // 3. Loop through data and create cards
        data.forEach(leak => {
            const card = document.createElement('div');
            card.classList.add('leak-card');

            // Normalise data fields (API uses 'name', backup uses 'website')
            const name = leak.name || leak.website || 'Unknown Breach';
            const dateStr = leak.date ? new Date(leak.date).toLocaleDateString() : 'Date Unknown';
            const recordsCompromised = (leak.records_compromised === 'Unknown' || leak.records_compromised === 'N/A')
                ? leak.records_compromised
                : (typeof leak.records_compromised === 'number' ? leak.records_compromised.toLocaleString() : leak.records_compromised);

            // Template Literal for card HTML
            card.innerHTML = `
                <h3>${name}</h3>
                <p><strong>Date:</strong> ${dateStr}</p>
                <p><strong>Impact:</strong> ${recordsCompromised} records</p>
                <p><strong>Summary:</strong> ${leak.summary || 'Details pending investigation.'}</p>
            `;
            leakList.appendChild(card);
        });
    }

    // --- UI CLEANUP HELPER ---
    /**
     * Re-enables inputs and updates pagination text
     */
    function finalizeUI(page, isLastPage) {
        if (!searchInput) return;

        searchInput.disabled = false;
        searchInput.placeholder = "Filter results by name...";
        searchInput.focus();

        if (prevPageBtn) prevPageBtn.disabled = page === 0;
        if (nextPageBtn) nextPageBtn.disabled = isLastPage;

        if (currentPageDisplay && !isSearching) {
            const modeText = isOfflineMode ? " (Offline Mode)" : "";
            currentPageDisplay.textContent = `Page ${page + 1}${modeText}`;
        }
    }

    // --- BACKUP DATA LOADER ---
    /**
     * Simulates pagination using the local BACKUP_DATA array.
     */
    function loadBackupData(page) {
        const start = page * ITEMS_PER_PAGE;
        const end = start + ITEMS_PER_PAGE;
        const pageData = BACKUP_DATA.slice(start, end);

        currentData = pageData;

        if (pageData.length > 0) {
            renderLeakData(pageData);
            updateUIState('success');
            // Check if the next slice would be empty to determine isLastPage
            const isLastPage = (start + ITEMS_PER_PAGE) >= BACKUP_DATA.length;
            finalizeUI(page, isLastPage);
        } else {
            // If even backup data is missing/empty
            updateUIState('error');
            if (errorText) errorText.textContent = "Database offline and no local records found for this page.";
            retryBtn?.classList.remove('hidden');
            searchInput.disabled = false;
        }
    }

    // --- CORE FETCH LOGIC (Hybrid Approach) ---
    /**
     * Fetches data from API. Uses recursion for retries.
     * Falls back to local backup data if API fails.
     */
    async function fetchLeakData(page, retries = 0) {
        isSearching = false; // Reset search state
        
        // 0. Optimization: If we already know the API is down, go straight to backup
        if (isOfflineMode) {
            loadBackupData(page);
            return;
        }

        const url = `${BASE_URL}?p=${page}`;

        // Lock UI elements while working
        if (searchInput) {
            searchInput.disabled = true;
            searchInput.placeholder = "Connecting to database...";
            searchInput.value = ""; // Clear search on page change
        }
        retryBtn?.classList.add('hidden');

        // UX: Update loading text based on retry count
        updateUIState('loading');
        if (loadingText) {
            if (retries === 0) {
                loadingText.textContent = "Connecting to database...";
            } else {
                loadingText.textContent = `Connection unstable. Retrying... (Attempt ${retries + 1} of ${MAX_AUTO_RETRIES + 1})`;
            }
        }

        try {
            // 1. Setup Timeout Controller
            const controller = new AbortController();
            const timeoutId = setTimeout(() => controller.abort(), SERVER_TIMEOUT_MS);

            // 2. Execute Fetch
            const response = await fetch(url, { signal: controller.signal });
            clearTimeout(timeoutId);

            // 3. Handle HTTP Errors
            if (!response.ok) {
                throw new Error(`Server Status: ${response.status}`);
            }

            const data = await response.json();

            // 4. Success State
            isOfflineMode = false;
            currentData = data;
            renderLeakData(data);
            updateUIState('success');

            // The API response should ideally tell us if there are more pages.
            // For now, we assume if we got less than 10 items, it's the last page.
            finalizeUI(page, data.length < ITEMS_PER_PAGE);

        } catch (error) {
            console.error("Fetch failed:", error);

            // 5. Retry Logic
            if (retries < MAX_AUTO_RETRIES) {
                // Wait 2 seconds (backoff strategy)
                await new Promise(r => setTimeout(r, 2000));
                fetchLeakData(page, retries + 1);
            } else {
                // 6. Fallback Strategy: Switch to Backup Data
                console.warn("API Unreachable after all retries. Switching to Backup Data.");
                isOfflineMode = true;
                loadBackupData(page);
            }
        }
    }

    // --- EVENT LISTENERS ---

    // 1. Manual Retry Button
    retryBtn?.addEventListener('click', () => {
        isOfflineMode = false; // Try live connection again
        fetchLeakData(currentPage, 0);
    });

    // 2. Search Bar (Global Offline Search / Local Live Search)
    searchInput?.addEventListener('input', (e) => {
        const searchTerm = e.target.value.toLowerCase().trim();
        isSearching = searchTerm !== "";

        if (isOfflineMode) {
            // Feature: Search the entire backup database
            if (!isSearching) {
                loadBackupData(currentPage); // Back to current page
                return;
            }

            const filteredData = BACKUP_DATA.filter(leak => {
                const name = (leak.name || leak.website || '').toLowerCase();
                return name.includes(searchTerm);
            });

            renderLeakData(filteredData);
            if (currentPageDisplay) currentPageDisplay.textContent = `Found ${filteredData.length} matches (Offline Search)`;
            // Disable pagination buttons during search
            if (prevPageBtn) prevPageBtn.disabled = true;
            if (nextPageBtn) nextPageBtn.disabled = true;

        } else {
            // Standard client-side filtering for live data
            if (!isSearching) {
                renderLeakData(currentData); // Restore current page view
            } else {
                const filteredData = currentData.filter(leak => {
                    const name = (leak.name || leak.website || '').toLowerCase();
                    return name.includes(searchTerm);
                });
                renderLeakData(filteredData);
            }

            // Restore/Update pagination text after search state change
            if (currentPageDisplay) {
                const modeText = isOfflineMode ? " (Offline Mode)" : "";
                currentPageDisplay.textContent = isSearching
                    ? `Searching Page ${currentPage + 1}`
                    : `Page ${currentPage + 1}${modeText}`;
            }

            // Lock pagination while filtering live data
            if (prevPageBtn) prevPageBtn.disabled = isSearching || currentPage === 0;
            if (nextPageBtn) nextPageBtn.disabled = isSearching || (currentData.length < ITEMS_PER_PAGE);
        }
    });

    // 3. Pagination Controls
    prevPageBtn?.addEventListener('click', () => {
        if (currentPage > 0) {
            currentPage--;
            searchInput.value = ''; // Clear search on page change
            fetchLeakData(currentPage);
        }
    });

    nextPageBtn?.addEventListener('click', () => {
        currentPage++;
        searchInput.value = ''; // Clear search on page change
        fetchLeakData(currentPage);
    });

    // --- INITIALIZATION ---
    fetchLeakData(currentPage);
});