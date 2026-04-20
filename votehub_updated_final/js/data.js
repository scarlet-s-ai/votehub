class VotingDataManager {
    constructor(storageKey = 'election_results') {
        this.storageKey = storageKey;

        if (!localStorage.getItem(this.storageKey)) {
            this.save({
                candidates: {},
                totalVotes: 0
            });
        }
    }

    save(data) {
        localStorage.setItem(this.storageKey, JSON.stringify(data));
    }

    load() {
        return JSON.parse(localStorage.getItem(this.storageKey));
    }

    castVote(candidateName) {
        const data = this.load();

        data.candidates[candidateName] = (data.candidates[candidateName] || 0) + 1;
        data.totalVotes++;

        this.save(data);
    }

    getResults() {
        return this.load().candidates;
    }
}

const DB = new VotingDataManager();
