const admins = [
    { email: 'vinod@admin.com', password: 'vinod123' },
    { email: 'pujitha@admi.com', password: 'pujitha123' },
    { email: 'nazma@admin.com', password: 'nazma123' }
];

// Student data embedded directly (60 students)
const students = [
    {"roll_number": "001", "password": "pass001", "voted": false},
    {"roll_number": "002", "password": "pass002", "voted": false},
    {"roll_number": "003", "password": "pass003", "voted": false},
    {"roll_number": "004", "password": "pass004", "voted": false},
    {"roll_number": "005", "password": "pass005", "voted": false},
    {"roll_number": "006", "password": "pass006", "voted": false},
    {"roll_number": "007", "password": "pass007", "voted": false},
    {"roll_number": "008", "password": "pass008", "voted": false},
    {"roll_number": "009", "password": "pass009", "voted": false},
    {"roll_number": "010", "password": "pass010", "voted": false},
    {"roll_number": "011", "password": "pass011", "voted": false},
    {"roll_number": "012", "password": "pass012", "voted": false},
    {"roll_number": "013", "password": "pass013", "voted": false},
    {"roll_number": "014", "password": "pass014", "voted": false},
    {"roll_number": "015", "password": "pass015", "voted": false},
    {"roll_number": "016", "password": "pass016", "voted": false},
    {"roll_number": "017", "password": "pass017", "voted": false},
    {"roll_number": "018", "password": "pass018", "voted": false},
    {"roll_number": "019", "password": "pass019", "voted": false},
    {"roll_number": "020", "password": "pass020", "voted": false},
    {"roll_number": "021", "password": "pass021", "voted": false},
    {"roll_number": "022", "password": "pass022", "voted": false},
    {"roll_number": "023", "password": "pass023", "voted": false},
    {"roll_number": "024", "password": "pass024", "voted": false},
    {"roll_number": "025", "password": "pass025", "voted": false},
    {"roll_number": "026", "password": "pass026", "voted": false},
    {"roll_number": "027", "password": "pass027", "voted": false},
    {"roll_number": "028", "password": "pass028", "voted": false},
    {"roll_number": "029", "password": "pass029", "voted": false},
    {"roll_number": "030", "password": "pass030", "voted": false},
    {"roll_number": "031", "password": "pass031", "voted": false},
    {"roll_number": "032", "password": "pass032", "voted": false},
    {"roll_number": "033", "password": "pass033", "voted": false},
    {"roll_number": "034", "password": "pass034", "voted": false},
    {"roll_number": "035", "password": "pass035", "voted": false},
    {"roll_number": "036", "password": "pass036", "voted": false},
    {"roll_number": "037", "password": "pass037", "voted": false},
    {"roll_number": "038", "password": "pass038", "voted": false},
    {"roll_number": "039", "password": "pass039", "voted": false},
    {"roll_number": "040", "password": "pass040", "voted": false},
    {"roll_number": "041", "password": "pass041", "voted": false},
    {"roll_number": "042", "password": "pass042", "voted": false},
    {"roll_number": "043", "password": "pass043", "voted": false},
    {"roll_number": "044", "password": "pass044", "voted": false},
    {"roll_number": "045", "password": "pass045", "voted": false},
    {"roll_number": "046", "password": "pass046", "voted": false},
    {"roll_number": "047", "password": "pass047", "voted": false},
    {"roll_number": "048", "password": "pass048", "voted": false},
    {"roll_number": "049", "password": "pass049", "voted": false},
    {"roll_number": "050", "password": "pass050", "voted": false},
    {"roll_number": "051", "password": "pass051", "voted": false},
    {"roll_number": "052", "password": "pass052", "voted": false},
    {"roll_number": "053", "password": "pass053", "voted": false},
    {"roll_number": "054", "password": "pass054", "voted": false},
    {"roll_number": "055", "password": "pass055", "voted": false},
    {"roll_number": "056", "password": "pass056", "voted": false},
    {"roll_number": "057", "password": "pass057", "voted": false},
    {"roll_number": "058", "password": "pass058", "voted": false},
    {"roll_number": "059", "password": "pass059", "voted": false},
    {"roll_number": "060", "password": "pass060", "voted": false}
];

// Initialize localStorage if not set
if (!localStorage.getItem('votes')) {
    localStorage.setItem('votes', JSON.stringify([0, 0, 0, 0])); // Votes for 4 candidates
}
if (!localStorage.getItem('votedUsers')) {
    localStorage.setItem('votedUsers', JSON.stringify([]));
}

// Login Page Logic (for login.html)
if (window.location.pathname.includes('login.html')) {
    const loginBtn = document.querySelector('.login-btn');
    const adminBtn = document.querySelector('.admin-btn');
    const usernameInput = document.getElementById('username');
    const passwordInput = document.getElementById('password');

    // Student Login
    loginBtn.addEventListener('click', () => {
        const roll = usernameInput.value.trim();
        const pass = passwordInput.value.trim();
        const student = students.find(s => s.roll_number === roll && s.password === pass);
        const messageDiv = document.createElement('div');
        messageDiv.id = 'message';
        document.querySelector('.container').appendChild(messageDiv);

        if (student) {
            const votedUsers = JSON.parse(localStorage.getItem('votedUsers'));
            if (votedUsers.includes(roll)) {
                messageDiv.textContent = 'You have already voted!';
            } else {
                window.location.href = 'vote.html?roll=' + roll;
            }
        } else {
            messageDiv.textContent = 'Invalid credentials or not eligible!';
        }
    });

    // Admin Login Redirect
    adminBtn.addEventListener('click', () => {
        window.location.href = 'admin.html';
    });
}

// Admin Login Logic (for admin.html)
if (window.location.pathname.includes('admin.html')) {
    const loginBtn = document.getElementById('loginBtn');
    const emailInput = document.getElementById('email');
    const passwordInput = document.getElementById('password');

    loginBtn.addEventListener('click', () => {
        const email = emailInput.value.trim();
        const password = passwordInput.value.trim();
        const messageDiv = document.createElement('div');
        messageDiv.id = 'adminMessage';
        document.querySelector('.container').appendChild(messageDiv);

        const admin = admins.find(a => a.email === email && a.password === password);
        if (admin) {
            localStorage.setItem('isAdmin', 'true');
            window.location.replace('results.html');
        } else {
            messageDiv.textContent = 'Invalid admin credentials!';
        }
    });
}

// Check Admin Access (for results.html and graph.html)
if (window.location.pathname.includes('results.html') || window.location.pathname.includes('graph.html')) {
    const isAdmin = localStorage.getItem('isAdmin');
    if (isAdmin !== 'true') {
        window.location.replace('admin.html');
    }
}

// Voting Logic (for vote.html)
let candidates = []; // Store candidates globally for consistent indexing
const candidatesDiv = document.getElementById('candidates');
const submitVoteBtn = document.getElementById('submitVote');
const voteMessage = document.getElementById('voteMessage');
let selectedCandidate = -1;

if (candidatesDiv) {
    async function loadCandidates() {
        try {
            const response = await fetch('candidates.json');
            if (!response.ok) throw new Error('Failed to fetch candidates.json');
            candidates = await response.json();
            candidatesDiv.innerHTML = ''; // Clear existing content
            candidates.forEach((cand, index) => {
                const div = document.createElement('div');
                div.classList.add('candidate');
                div.innerHTML = `
                    <img src="${cand.image}" alt="${cand.name}">
                    <p>${cand.name}</p>
                    <input type="radio" name="candidate" value="${index}" onclick="selectCandidate(${index})">
                `;
                candidatesDiv.appendChild(div);
            });
            console.log('Candidates loaded in vote.html:', candidates);
            console.log('Current votes:', JSON.parse(localStorage.getItem('votes')));
        } catch (error) {
            console.error('Error loading candidates:', error);
            voteMessage.textContent = 'Failed to load candidates!';
        }
    }
    loadCandidates();

    window.selectCandidate = function(index) {
        selectedCandidate = index;
        submitVoteBtn.disabled = false;
        console.log('Selected candidate:', candidates[index]?.name, 'Index:', index);
    };

    if (submitVoteBtn) {
        submitVoteBtn.addEventListener('click', () => {
            if (selectedCandidate !== -1) {
                const urlParams = new URLSearchParams(window.location.search);
                const roll = urlParams.get('roll');
                let votes = JSON.parse(localStorage.getItem('votes')) || [0, 0, 0, 0];
                votes[selectedCandidate] = (votes[selectedCandidate] || 0) + 1;
                localStorage.setItem('votes', JSON.stringify(votes));
                console.log('Vote recorded for', candidates[selectedCandidate]?.name, 'Votes:', votes);

                let votedUsers = JSON.parse(localStorage.getItem('votedUsers')) || [];
                votedUsers.push(roll);
                localStorage.setItem('votedUsers', JSON.stringify(votedUsers));
                console.log('Voted users:', votedUsers);

                voteMessage.textContent = 'Vote submitted successfully!';
                submitVoteBtn.disabled = true;
                window.location.href = 'index.html'; // Immediate redirect to index.html
            } else {
                voteMessage.textContent = 'Please select a candidate!';
                console.log('No candidate selected');
            }
        });
    }
}

// Results Logic (for results.html)
if (window.location.pathname.includes('results.html')) {
    async function loadResults() {
        try {
            const response = await fetch('candidates.json');
            if (!response.ok) throw new Error('Failed to fetch candidates.json');
            candidates = await response.json();
            const voteCounts = JSON.parse(localStorage.getItem('votes')) || [0, 0, 0, 0];
            console.log('Results candidates:', candidates);
            console.log('Vote counts:', voteCounts);

            candidates.forEach((cand, index) => {
                const voteElement = document.getElementById(`${cand.name.toLowerCase()}-votes`);
                const bar = document.getElementById(`${cand.name.toLowerCase()}-bar`);
                if (voteElement && bar) {
                    voteElement.textContent = `Votes: ${voteCounts[index] || 0}`;
                    const maxVotes = Math.max(...voteCounts);
                    const width = maxVotes ? (voteCounts[index] / maxVotes) * 100 : 0;
                    bar.style.width = `${width}%`;
                    if (voteCounts[index] === maxVotes && maxVotes > 0) {
                        bar.style.background = 'linear-gradient(90deg, #dc2626, #f87171)';
                    }
                    console.log(`Updated ${cand.name}: Votes=${voteCounts[index]}, Width=${width}%`);
                } else {
                    console.error(`Element not found for ${cand.name.toLowerCase()}`);
                }
            });
        } catch (error) {
            console.error('Error loading results:', error);
            const container = document.querySelector('.container');
            if (container) {
                container.innerHTML += '<p>Error loading results. Please try again.</p>';
            }
        }
    }
    loadResults();
}

// Graph Logic (for graph.html)
if (window.location.pathname.includes('graph.html')) {
    const voteChart = document.getElementById('voteChart');
    if (voteChart) {
        async function loadGraph() {
            try {
                const response = await fetch('candidates.json');
                if (!response.ok) throw new Error('Failed to fetch candidates.json');
                candidates = await response.json();
                const votes = JSON.parse(localStorage.getItem('votes')) || [0, 0, 0, 0];
                const labels = candidates.map(c => c.name);
                const data = votes;
                console.log('Graph data:', { labels, data });

                new Chart(voteChart, {
                    type: 'bar',
                    data: {
                        labels: labels,
                        datasets: [{
                            label: 'Votes',
                            data: data,
                            backgroundColor: ['#ff6384', '#36a2eb', '#ffce56', '#4bc0c0']
                        }]
                    },
                    options: {
                        scales: {
                            y: { beginAtZero: true }
                        }
                    }
                });
            } catch (error) {
                console.error('Error loading graph:', error);
            }
        }
        loadGraph();
    }
}