class db {
    constructor(key, db = []) {
        this.key = String(key);
        if(localStorage.getItem(this.key) === null) {
            this.updateDb(db);
        }
    }

    getDb = () => {
        const db = localStorage.getItem(this.key);
        return db ? JSON.parse(db) : [];
    }

    updateDb = (newDb) => {        
        const dbJSON = JSON.stringify(newDb);
        localStorage.setItem(this.key, dbJSON);
    }

    getItem = (id) => {
        const db = this.getDb();

        if(id) {
            const item = db.find(element => String(element.id) === String(id));
            return item || 'item not found';
        } else {
            return 'given id isn’t correct';
        }
    }

    updateItem = (obj) => {
        const db = this.getDb();
        
        const indexUpdateItem =  db.findIndex(element => element.id === obj.id);

        if(indexUpdateItem !== -1) {
            db[indexUpdateItem] = obj;
            this.updateDb(db);
        } else {
            return 'item not found';
        }       
    }

    setItem = (obj) => {
        const db = [...this.getDb(), obj];

        this.updateDb(db);
    }

    deleteItem = (id) => {
        const db = this.getDb();
        const filtered = db.filter(element => String(element.id) !== String(id));
        this.updateDb(filtered);
    }

    clearDb = () => {
        localStorage.removeItem(this.key);
    }
}