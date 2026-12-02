// Election Data Storage
let election = JSON.parse(localStorage.getItem('election')) || null;
let positions = JSON.parse(localStorage.getItem('positions')) || [];
let candidates = JSON.parse(localStorage.getItem('candidates')) || [];
let ballots = JSON.parse(localStorage.getItem('ballots')) || [];

let adminLoggedIn = false;
let currentBallot = {};
let selectedCandidateForDetail = null;
let currentResultsFilter = 'all';

const d = new Date();
const date = d.getDate() + d.getMonth() + 1 + d.getFullYear();
document.write(date);

// Sample Election Data
const sampleElection = {
    id: 1,
    name: 'General Election 2026',
    date: '2026-02-22',
    time: '09:00',
    description: 'Vote for your preferred candidates in the 2026 General Election',
    status: 'active'
};

const samplePositions = [
    {
        id: 1,
        title: 'President',
        description: 'Leads the organization, sets strategic direction and ensures overall success.',
        votesPerVoter: 1
    },
    {
        id: 2,
        title: 'Vice President',
        description: 'Supports the President, assumes leadership when needed and drives key initiatives',
        votesPerVoter: 1
    },
    {
        id: 3,
        title: 'Senator',
        description: 'Represents state interests, shapes legislation and serves constituents.',
        votesPerVoter: 1
    },
    {
        id: 4,
        title: 'Treasurer',
        description: 'Oversees financial management, budgeting and ensure financial stability of the organization',
        votesPerVoter: 1
    },
    {
        id: 5,
        title: 'Treasury Assistant',
        description: 'Supports financial operations, manages transactions and maintains accurate records.',
        votesPerVoter: 1
    },
    {
        id: 6,
        title: 'Cultural Affairs',
        description: 'Promotes and preserves cultural heritage, fosters community engagement.',
        votesPerVoter: 1
    },
    {
        id: 7,
        title: 'Academic Affairs',
        description: 'Oversees educational programs, curriculum and student academic support.',
        votesPerVoter: 1
    },
    {
        id: 8,
        title: 'Public Relations Officers',
        description: 'Manages communications, builds relationships and promotes the organizations images.',
        votesPerVoter: 1
    },
    {
        id: 9,
        title: 'Sports Captain',
        description: 'Leads the team, motivates players and promotes sportsmanship.',
        votesPerVoter: 1
    },
    {
        id: 10,
        title: 'Technology Head',
        description: 'Leads tech strategy, drives innovation and ensures IT infrastructure.',
        votesPerVoter: 1
    },
    {
        id: 11,
        title: 'Welfare Officer',
        description: 'Supports well-being, resolves issues and promotes employee benefits.',
        votesPerVoter: 1
    },
    {
        id: 12,
        title: 'Event Coordinator',
        description: 'Plans, executes and ensures successful events and functions.',
        votesPerVoter: 1
    }
];

const sampleCandidates = [
    {
        id: 1,
        positionId: 1,
        name: 'Dr. Dipik Chaudhari',
        party: 'Democratic Party',
        bio: 'Dr. Dipik Chaudhari is a former Governor with 20 years of public service experience.',
        platform: 'Healthcare reform, climate action, economic growth, education',
        photo: '👩‍⚖️'
    },
    {
        id: 2,
        positionId: 1,
        name: 'Sachin Mehta',
        party: 'Republican Party',
        bio: 'Sachin Mehta is a successful businessman and entrepreneur with extensive economic expertise.',
        platform: 'Tax reform, business growth, national security, immigration reform',
        photo: '👨‍💼'
    },
    {
        id: 3,
        positionId: 1,
        name: 'Nota'
    },
    {
        id: 4,
        positionId: 2,
        name: 'Dr. Aisha Khan',
        party: 'Green Party',
        bio: 'Environmental scientist and advocate for sustainable development.',
        platform: 'Climate leadership, renewable energy, environmental protection, justice',
        photo: '👩‍🔬'
    },
    {
        id: 5,
        positionId: 2,
        name: 'Swati Kolhe',
        party: 'Democratic Party',
        bio: 'Long-time legislator with strong community support.',
        platform: 'Education funding, healthcare access, community development',
        photo: '👨‍💼'
    },
    {
        id: 6,
        positionId: 2,
        name: 'Nota'
    },
    {
        id: 7,
        positionId: 3,
        name: 'Anita Desai',
        party: 'Republican Party',
        bio: 'Former business executive with private sector experience.',
        platform: 'Fiscal responsibility, government efficiency, job creation',
        photo: '👩‍💼'
    },
    {
        id: 8,
        positionId: 3,
        name: 'Raj Patel',
        party: 'Democratic Party',
        bio: 'Civil rights lawyer and community advocate.',
        platform: 'Justice reform, worker rights, consumer protection',
        photo: '👨‍⚖️'
    },
    {
        id: 9,
        positionId: 3,
        name: 'Nota'
    },
    {
        id: 10,
        positionId: 4,
        name: 'Maya Singh',
        party: 'Republican Party',
        bio: 'Business owner and chamber of commerce president.',
        platform: 'Small business support, deregulation, economic growth',
        photo: '👩‍💼'
    },
    {
        id: 11,
        positionId: 4,
        name: 'Dr. Vikram Rao',
        party: 'Independent',
        bio: 'Professor and public policy expert.',
        platform: 'Bipartisan cooperation, effective governance, innovation',
        photo: '👨‍🏫'
    },
    {
        id: 12,
        positionId: 4,
        name: 'Nota'
    },
    {
        id: 13,
        positionId: 5,
        name: 'Rahul Chaudhary',
        bio: 'Seasoned economist with 15+ years in public finance, expertise in budget planning, taxation and financial management.',
        platform: 'Transparent tax system, Digital payments boost, Strengthen financial management, Infrastructure and social sector investment.',
        photo: ''
    },
    {
        id: 14,
        positionId: 5,
        name: 'Manisha Tayade',
        bio: 'Experienced finance professional with expertise in public policy and economic development.',
        platform: 'Increase funding for social welfare programs, Progressive taxation reform, Boost employment through MSME growth, Enhance transparency in budget allocation.',
        photo: ''
    },
    {
        id: 15,
        positionId: 5,
        name: 'Nota'
    },
    {
        id: 16,
        positionId: 6,
        name: 'Arun Patil',
        bio: 'Passionate about preserving India cultural heritage, with experience in arts management.',
        platform: 'Promote Indian arts globally, Restore and preserve cultural landmarks, Support local artisans and craftsmen, Revitalize traditional festivals and events',
        photo: ''
    },
    {
        id: 17,
        positionId: 6,
        name: 'Sita Kumari',
        bio: 'Arts enthusiast with a background in cultural policy and community development.',
        platform: 'Increase funding for cultural institutions, Foster inter-cultural dialogue and exchange, Support emerging artists and talent, Make cultural events more accessible to all.',
        photo: ''
    },
    {
        id: 18,
        positionId: 6,
        name: 'Nota',
    },
    {
        id: 19,
        positionId: 7,
        name: 'Dr. Sarang Nemade',
        bio: 'Educationist with expertise in curriculum development and policy-making.',
        platform: 'Revamp curriculum for 21st-century skills, Improve teacher training and resources, Enhance digital education infrastructure, Increase scholarships for underprivileged students.',
        photo: ''
    },
    {
        id: 20,
        positionId: 7,
        name: 'Prof. Priyanka Waghulde',
        bio: 'Veteran educator with experience in academic administration and research.',
        platform: 'Promote vocational training and skill development, Encourage innovation and entrepreneurship in education, Strengthen industry academia collaboration, Improve access to quality education for all.',
        photo: ''
    },
    {
        id: 21,
        positionId: 7,
        name: 'Nota'
    },
    {
        id: 22,
        positionId: 8,
        name: 'Samrudhhi Patil',
        bio: 'Skilled communicator with experience in media relations and public outreach.',
        platform: 'Enhance government-citizen engagement, Increase transparency in communication, Address public grievances effectively, Promote government achievemnets and initiaties.'
    },
    {
        id: 23,
        positionId: 8,
        name: 'Amit Shah',
        bio: 'Strategic communicator with expertise in digital media and stakeholder management.',
        platform: 'Leverage social media for public outreach, Build strong media relations, Craft compelling narratives for government initiatives, Foster a positive image of government programs.',
        photo: ''
    },
    {
        id: 24,
        positionId: 8,
        name: 'Nota'
    },
    {
        id: 25,
        positionId: 9,
        name: 'Rohit Sharma',
        bio: 'Successful cricketer with numerous international titles,leading India cricket team to victory.',
        platform: 'Promote grassroots cricket development, Support athletes in Olympic sports, Improve sports infrastructure naionwide, Encourage fitness and sports culture.',
        photo: ''
    },
    {
        id: 26,
        positionId: 9,
        name: 'Saloni Patil',
        bio: 'Acclaimed tennis player with multiple Grand Slam titles, inspiring a generation of athletes.',
        platform: 'Boost funding for womens sport, Develop sports science and analytics, Support para-athletes and inclusivity, Foster sports entrepreneurship and innovation.',
        photo: ''
    },
    {
        id: 27,
        positionId: 9,
        name: 'Nota'
    },
    {
        id: 28,
        positionId: 10,
        name: 'Rajesh Kumar',
        bio: 'Tech expert with experience in digital transformation and innovation.',
        platform: 'Drive digital India initiatives, Improve cybersecurity measures, Foster tech startups and innovation, Enhance e-governance and digital services.',
        photo: ''
    },
    {
        id: 29,
        positionId: 10,
        name: 'Dr. Hemal Supe',
        bio: 'Renowned tech leader with expertise in AI and data science.',
        platform: 'Leverage AI for public services, Boost tech education and skills, Develop smart city infrastructure, Encourage industry-academia collaboration.',
        photo: ''
    },
    {
        id: 30,
        positionId: 10,
        name: 'Nota'
    },
    {
        id: 31,
        positionId: 11,
        name: 'Isha Murai',
        bio: 'Social worker with experience in community development and empowerment.',
        platform: 'Enhance social security schemes, Support marginalized communities, Improve access to healthcare and education, Foster inclusive growth and development.',
        photo: ''
    },
    {
        id: 32,
        positionId: 11,
        name: 'Vikram Singh',
        bio: 'Dedicated to rural upliftment with expertise in livelihood programs.',
        platform: 'Boost rural infrastructure deelopment, Empower women and youth through self-help groups, Improve access to basic amenities, Strengthen community-based initiatives.',
        photo: ''
    },
    {
        id: 33,
        positionId: 11,
        name: 'Nota'
    },
    {
        id: 34,
        positionId: 12,
        name: 'Nisha Patel',
        bio: 'Creative event planner with experience in managing large-scale events and festivals.',
        platform: 'Organize engaging public events, Promote cultural and sports events, Enhance citizen participation, Showcase India diversity and heritage.',
        photo: ''
    },
    {
        id: 35,
        positionId: 12,
        name: 'Rohan Mehta',
        bio: 'Skilled in event logistics and stakeholder management.',
        platform: 'Host successful national and international events, Boost tourism through cultural events, Improve event planning and execution, Leverage events for social causes.',
        photo: '',
    }
];

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    initializeData();
    loadBallot();
    updateNavigation();
    updateAdminStats();
});

function initializeData() {
    if (election.length === 0) {
        election = sampleElection;
        localStorage.setItem('election', JSON.stringify(election));
    }
    
    if (positions.length === 0) {
        positions = samplePositions;
        localStorage.setItem('positions', JSON.stringify(positions));
    }
    
    if (candidates.length === 0) {
        candidates = sampleCandidates;
        localStorage.setItem('candidates', JSON.stringify(candidates));
    }
    
    updateElectionInfo();
}

function updateElectionInfo() {
    if (election) {
        document.getElementById('election-name').textContent = election.name;
        document.getElementById('election-date').textContent = formatDate(election.date);
    }
}

function formatDate(dateStr) {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateStr).toLocaleDateString('en-US', options);
}

// Navigation
function showSection(sectionId) {
    document.querySelectorAll('.section').forEach(section => {
        section.classList.remove('active');
    });
    document.getElementById(sectionId).classList.add('active');

    document.querySelectorAll('.nav-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    event.target.classList.add('active');

    if (sectionId === 'ballot') {
        loadBallot();
    } else if (sectionId === 'results') {
        loadResults();
    } else if (sectionId === 'candidates') {
        loadCandidates();
    }
}

function updateNavigation() {
    const filterSelect = document.getElementById('position-filter');
    filterSelect.innerHTML = '<option value="">All Positions</option>';
    
    positions.forEach(pos => {
        const option = document.createElement('option');
        option.value = pos.id;
        option.textContent = pos.title;
        filterSelect.appendChild(option);
    });

    const candidateSelect = document.getElementById('candidate-position');
    candidateSelect.innerHTML = '<option value="">Select a position</option>';
    
    positions.forEach(pos => {
        const option = document.createElement('option');
        option.value = pos.id;
        option.textContent = pos.title;
        candidateSelect.appendChild(option);
    });
}

// ==================== BALLOT SECTION ====================

function loadBallot() {
    const container = document.getElementById('positions-container');
    
    if (positions.length === 0) {
        document.getElementById('no-positions').style.display = 'block';
        container.innerHTML = '';
        return;
    }

    document.getElementById('no-positions').style.display = 'none';
    
    container.innerHTML = positions.map(position => {
        const positionCandidates = candidates.filter(c => c.positionId === position.id);
        const isSingleVote = position.votesPerVoter === 1;
        const currentVotes = currentBallot[position.id] || [];

        return `
            <div class="position-card">
                <div class="position-header">
                    <div>
                        <div class="position-title">${position.title}</div>
                        <div class="position-info">Select ${position.votesPerVoter} candidate(s)</div>
                    </div>
                </div>
                
                <div class="position-description">${position.description}</div>
                
                <div class="candidates-options">
                    ${positionCandidates.map(candidate => `
                        <div class="candidate-option ${currentVotes.includes(candidate.id) ? 'selected' : ''}">
                            <input type="${isSingleVote ? 'radio' : 'checkbox'}" 
                                   name="position-${position.id}" 
                                   value="${candidate.id}"
                                   onchange="updateBallot(${position.id}, ${candidate.id}, this, ${position.votesPerVoter})"
                                   ${currentVotes.includes(candidate.id) ? 'checked' : ''}>
                            <div class="candidate-option-info">
                                <div class="candidate-option-name">${candidate.name}</div>
                                <div class="candidate-option-party">${candidate.party}</div>
                                <div class="candidate-option-bio">${candidate.bio.substring(0, 80)}...</div>
                                <div class="candidate-option-detail-link" onclick="showCandidateDetail(${candidate.id})">View Profile →</div>
                            </div>
                        </div>
                    `).join('')}
                </div>
            </div>
        `;
    }).join('');
}

function updateBallot(positionId, candidateId, element, maxVotes) {
    if (!currentBallot[positionId]) {
        currentBallot[positionId] = [];
    }

    if (element.type === 'radio') {
        currentBallot[positionId] = [candidateId];
        
        document.querySelectorAll(`input[name="position-${positionId}"]`).forEach(radio => {
            radio.parentElement.classList.toggle('selected', radio.checked);
        });
    } else {
        if (element.checked) {
            if (currentBallot[positionId].length < maxVotes) {
                currentBallot[positionId].push(candidateId);
            } else {
                element.checked = false;
                alert(`You can only select ${maxVotes} candidate(s) for this position.`);
                return;
            }
        } else {
            currentBallot[positionId] = currentBallot[positionId].filter(id => id !== candidateId);
        }
        element.parentElement.classList.toggle('selected', element.checked);
    }

    updateBallotButton();
}

function updateBallotButton() {
    const allPositionsFilled = positions.every(pos => {
        const votes = currentBallot[pos.id] || [];
        return votes.length > 0;
    });

    document.getElementById('submit-ballot-btn').disabled = !allPositionsFilled;
}

function resetBallot() {
    if (confirm('Are you sure you want to clear your ballot?')) {
        currentBallot = {};
        loadBallot();
        updateBallotButton();
    }
}

function submitBallot() {
    if (!Object.keys(currentBallot).length) {
        alert('Please select candidates before submitting.');
        return;
    }

    const ballot = {
        id: Date.now(),
        timestamp: new Date().toISOString(),
        votes: currentBallot
    };

    ballots.push(ballot);
    localStorage.setItem('ballots', JSON.stringify(ballots));

    alert('✓ Your ballot has been successfully submitted!');
    currentBallot = {};
    loadBallot();
    updateBallotButton();
}

// ==================== CANDIDATES SECTION ====================

function loadCandidates() {
    const container = document.getElementById('candidates-container');
    const selectedPosition = document.getElementById('position-filter').value;

    let filteredCandidates = candidates;
    
    if (selectedPosition) {
        filteredCandidates = candidates.filter(c => c.positionId === parseInt(selectedPosition));
    }

    if (filteredCandidates.length === 0) {
        document.getElementById('no-candidates').style.display = 'block';
        container.innerHTML = '';
        return;
    }

    document.getElementById('no-candidates').style.display = 'none';
    
    container.innerHTML = filteredCandidates.map(candidate => {
        const position = positions.find(p => p.id === candidate.positionId);
        return `
            <div class="candidate-card" onclick="showCandidateDetail(${candidate.id})">
                <div class="candidate-card-image">${candidate.photo}</div>
                <div class="candidate-card-content">
                    <div class="candidate-card-name">${candidate.name}</div>
                    <div class="candidate-card-meta">
                        <span class="badge">${position.title}</span>
                        <span class="badge party">${candidate.party}</span>
                    </div>
                    <div class="candidate-card-bio">${candidate.bio}</div>
                </div>
            </div>
        `;
    }).join('');
}

function filterCandidates() {
    loadCandidates();
}

function showCandidateDetail(candidateId) {
    const candidate = candidates.find(c => c.id === candidateId);
    if (!candidate) return;

    const position = positions.find(p => p.id === candidate.positionId);

    document.getElementById('modal-photo').innerHTML = `<div style="font-size: 5em;">${candidate.photo}</div>`;
    document.getElementById('modal-name').textContent = candidate.name;
    document.getElementById('modal-position').textContent = position.title;
    document.getElementById('modal-party').textContent = candidate.party;
    document.getElementById('modal-bio').textContent = candidate.bio;
    document.getElementById('modal-platform').textContent = candidate.platform;

    document.getElementById('candidate-modal').classList.add('active');
}

function closeCandidateModal() {
    document.getElementById('candidate-modal').classList.remove('active');
}

// ==================== RESULTS SECTION ====================

function loadResults() {
    const container = document.getElementById('results-container');
    
    if (positions.length === 0 || ballots.length === 0) {
        document.getElementById('no-results').style.display = 'block';
        container.innerHTML = '';
        return;
    }

    document.getElementById('no-results').style.display = 'none';
    
    container.innerHTML = positions.map(position => {
        const positionCandidates = candidates.filter(c => c.positionId === position.id);
        
        const voteResults = {};
        positionCandidates.forEach(candidate => {
            voteResults[candidate.id] = 0;
        });

        ballots.forEach(ballot => {
            if (ballot.votes[position.id]) {
                ballot.votes[position.id].forEach(candidateId => {
                    voteResults[candidateId]++;
                });
            }
        });

        const totalVotes = Object.values(voteResults).reduce((a, b) => a + b, 0);
        
        const results = positionCandidates.map(candidate => ({
            candidate,
            votes: voteResults[candidate.id] || 0
        })).sort((a, b) => b.votes - a.votes);

        return `
            <div class="result-card">
                <div class="result-title">${position.title}</div>
                ${results.map(result => {
                    const percentage = totalVotes === 0 ? 0 : ((result.votes / totalVotes) * 100).toFixed(1);
                    return `
                        <div class="result-item">
                            <div class="result-header">
                                <span class="result-name">${result.candidate.name}</span>
                                <span class="result-stats">${result.votes} votes (${percentage}%)</span>
                            </div>
                            <div class="progress-bar">
                                <div class="progress-fill" style="width: ${percentage}%"></div>
                            </div>
                        </div>
                    `;
                }).join('')}
                <div class="total-votes">
                    Total Votes Cast: <strong>${totalVotes}</strong>
                </div>
            </div>
        `;
    }).join('');
}

function filterResults(filter) {
    currentResultsFilter = filter;
    document.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');
    loadResults();
}

// ==================== ADMIN SECTION ====================

function loginAdmin() {
    const password = document.getElementById('admin-password').value;
    
    if (password === 'admin123') {
        adminLoggedIn = true;
        document.getElementById('admin-login').style.display = 'none';
        document.getElementById('admin-panel').style.display = 'block';
        loadAdminPanel();
    } else {
        alert('❌ Incorrect password.');
        document.getElementById('admin-password').value = '';
    }
}

function logoutAdmin() {
    adminLoggedIn = false;
    document.getElementById('admin-login').style.display = 'block';
    document.getElementById('admin-panel').style.display = 'none';
    document.getElementById('admin-password').value = '';
}

function loadAdminPanel() {
    updateAdminStats();
    loadPositionsList();
    loadCandidatesList();
    loadManageElection();
}

function createElection(event) {
    event.preventDefault();

    const name = document.getElementById('election-name-input').value;
    const date = document.getElementById('election-date-input').value;
    const time = document.getElementById('election-time-input').value;
    const description = document.getElementById('election-description-input').value;

    election = {
        id: Date.now(),
        name,
        date,
        time,
        description,
        status: 'active'
    };

    localStorage.setItem('election', JSON.stringify(election));
    updateElectionInfo();
    loadManageElection();

    alert('✓ Election created successfully!');

    // Reset form
    document.getElementById('election-name-input').value = '';
    document.getElementById('election-date-input').value = '';
    document.getElementById('election-time-input').value = '';
    document.getElementById('election-description-input').value = '';
}

function addPosition(event) {
    event.preventDefault();

    const title = document.getElementById('position-title').value;
    const description = document.getElementById('position-description').value;
    const votesPerVoter = parseInt(document.getElementById('votes-per-voter').value);

    const position = {
        id: positions.length > 0 ? Math.max(...positions.map(p => p.id)) + 1 : 1,
        title,
        description,
        votesPerVoter
    };

    positions.push(position);
    localStorage.setItem('positions', JSON.stringify(positions));
    updateNavigation();
    loadPositionsList();

    alert('✓ Position added successfully!');

    document.getElementById('position-title').value = '';
    document.getElementById('position-description').value = '';
    document.getElementById('votes-per-voter').value = '1';
}

function addCandidate(event) {
    event.preventDefault();

    const positionId = parseInt(document.getElementById('candidate-position').value);
    const name = document.getElementById('candidate-name').value;
    const party = document.getElementById('candidate-party').value;
    const bio = document.getElementById('candidate-bio').value;
    const platform = document.getElementById('candidate-platform').value;
    const photo = document.getElementById('candidate-photo').value;

    const candidate = {
        id: candidates.length > 0 ? Math.max(...candidates.map(c => c.id)) + 1 : 1,
        positionId,
        name,
        party,
        bio,
        platform,
        photo: photo || '👤'
    };

    candidates.push(candidate);
    localStorage.setItem('candidates', JSON.stringify(candidates));
    loadCandidatesList();

    alert('✓ Candidate added successfully!');

    document.getElementById('candidate-position').value = '';
    document.getElementById('candidate-name').value = '';
    document.getElementById('candidate-party').value = '';
    document.getElementById('candidate-bio').value = '';
    document.getElementById('candidate-platform').value = '';
    document.getElementById('candidate-photo').value = '';
}

function loadPositionsList() {
    const container = document.getElementById('positions-list');
    
    if (positions.length === 0) {
        container.innerHTML = '<p style="text-align: center; color: #999;">No positions yet. Create one above.</p>';
        return;
    }

    container.innerHTML = positions.map(pos => `
        <div class="item-row">
            <div class="item-info">
                <h4>${pos.title}</h4>
                <p>${pos.description || 'No description'} • ${pos.votesPerVoter} vote(s)</p>
            </div>
            <div class="item-actions">
                <button onclick="editPosition(${pos.id})" class="btn-secondary">Edit</button>
                <button onclick="deletePosition(${pos.id})" class="btn-remove">Delete</button>
            </div>
        </div>
    `).join('');
}

function loadCandidatesList() {
    const container = document.getElementById('candidates-list');
    
    if (candidates.length === 0) {
        container.innerHTML = '<p style="text-align: center; color: #999;">No candidates yet. Add one above.</p>';
        return;
    }

    container.innerHTML = candidates.map(cand => {
        const position = positions.find(p => p.id === cand.positionId);
        return `
            <div class="item-row">
                <div class="item-info">
                    <h4>${cand.name}</h4>
                    <p>${cand.party || 'No party'} • ${position ? position.title : 'Unknown Position'}</p>
                </div>

                <div class="item-actions">
                    <button onclick="editCandidate(${cand.id})" class="btn-secondary">Edit</button>
                    <button onclick="deleteCandidate(${cand.id})" class="btn-remove">Delete</button>
                </div>
            </div>
        `;
    }).join('');
}


function loadManageElection() {
    const container = document.getElementById('manage-election');
    
    if (!election) {
        document.getElementById('no-election').style.display = 'block';
        return;
    }

    document.getElementById('no-election').style.display = 'none';
    
    container.innerHTML = `
        <div class="item-row">
            <div class="item-info">
                <h4>${election.name}</h4>
                <p>${formatDate(election.date)} at ${election.time} • Status: ${election.status}</p>
            </div>
            <div class="item-actions">
                <button onclick="closeElection()" class="btn-secondary">Close Election</button>
                <button onclick="deleteElection()" class="btn-remove">Delete</button>
            </div>
        </div>
    `;
}

function editPosition(positionId) {
    if (positions.length === 0) {
        alert('No positions to edit. Add one first.');
        return;
    }
    
    const positionTitles = positions.filter(p => p.title).map((p, i) => `${i + 1}. ${p.title}`).join('\n');
    const selectedIndex = prompt('Select position to edit (enter number):\n' + positionTitles);
    
    if (selectedIndex !== null && selectedIndex.trim() !== '') {
        const index = parseInt(selectedIndex) - 1;
        if (index >= 0 && index < positions.length) {
            const position = positions[index];
            const newTitle = prompt('Edit Position Title:', position.title);
            if (newTitle !== null && newTitle.trim() !== '') {
                position.title = newTitle;
                localStorage.setItem('positions', JSON.stringify(positions));
                alert('✓ Position updated.');
                loadPositionsList();
                loadManageElection();
            }
        } else {
            alert('Invalid selection.');
        }
    }
}

function deletePosition(positionId) {
    if (confirm('Delete this position and all its candidates?')) {
        positions = positions.filter(p => p.id !== positionId);
        candidates = candidates.filter(c => c.positionId !== positionId);
        localStorage.setItem('positions', JSON.stringify(positions));
        localStorage.setItem('candidates', JSON.stringify(candidates));
        updateNavigation();
        loadPositionsList();
        loadCandidatesList();
    }
}

function editCandidate(candidateId) {
    if (candidates.length === 0) {
        alert('No candidates to edit. Add one first.');
        return;
    }
    
    const candidateNames = candidates.map((c, i) => `${i + 1}. ${c.name}`).join('\n');
    const selectedIndex = prompt('Select candidate to edit (enter number):\n' + candidateNames);
    
    if (selectedIndex !== null && selectedIndex.trim() !== '') {
        const index = parseInt(selectedIndex) - 1;
        if (index >= 0 && index < candidates.length) {
            const candidate = candidates[index];
            const newName = prompt('Edit Candidate Name:', candidate.name);
            if (newName !== null && newName.trim() !== '') {
                candidate.name = newName;
                localStorage.setItem('candidates', JSON.stringify(candidates));
                alert('✓ Candidate updated.');
                loadCandidatesList();
                loadManageElection();
            }
        } else {
            alert('Invalid selection.');
        }
    }
}

function deleteCandidate(candidateId) {
    if (confirm('Delete this candidate?')) {
        candidates = candidates.filter(c => c.id !== candidateId);
        localStorage.setItem('candidates', JSON.stringify(candidates));
        loadCandidatesList();
    }
}

function closeElection() {
    if (election) {
        election.status = 'closed';
        localStorage.setItem('election', JSON.stringify(election));
        loadManageElection();
        alert('✓ Election closed.');
    }
}

function deleteElection() {
    if (confirm('Delete this election and all data?')) {
        election = null;
        positions = [];
        candidates = [];
        ballots = [];
        localStorage.removeItem('election');
        localStorage.setItem('positions', JSON.stringify(positions));
        localStorage.setItem('candidates', JSON.stringify(candidates));
        localStorage.setItem('ballots', JSON.stringify(ballots));
        loadManageElection();
        alert('✓ Election deleted.');
    }
}

function updateAdminStats() {
    const totalVotes = ballots.reduce((sum, ballot) => {
        return sum + Object.values(ballot.votes).reduce((s, arr) => s + arr.length, 0);
    }, 0);

    document.getElementById('stat-total-votes').textContent = totalVotes;
    document.getElementById('stat-voters').textContent = ballots.length;
    document.getElementById('stat-positions').textContent = positions.length;
    document.getElementById('stat-candidates').textContent = candidates.length;
}

// Edit functions for Election, Position, and Candidate
function editElection() {
    if (!election) {
        alert('No election to edit. Create one first.');
        return;
    }
    
    const newName = prompt('Edit Election Name:', election.name);
    if (newName !== null && newName.trim() !== '') {
        election.name = newName;
        localStorage.setItem('election', JSON.stringify(election));
        document.getElementById('election-name').textContent = newName;
        alert('✓ Election updated.');
        loadManageElection();
    }
}

// Close modal on outside click
window.onclick = function(event) {
    const modal = document.getElementById('candidate-modal');
    if (event.target === modal) {
        closeCandidateModal();
    }
}
