import { LightningElement, api } from 'lwc';

/**
 * Reusable lookup. Used across the org.
 * @api objectApiName  - object to search, e.g. "User" or "Group"
 * @api label          - field label
 * Fires "select" with detail { id, name }.
 */
export default class CustomLookup extends LightningElement {
    @api objectApiName;
    @api label;
    searchTerm = '';
    results = [];

    get hasResults() {
        return this.results.length > 0;
    }

    handleSearch(event) {
        this.searchTerm = event.target.value;
        // Search implementation omitted in the practice app.
    }

    handleSelect(event) {
        const id = event.currentTarget.dataset.id;
        const match = this.results.find((r) => r.id === id);
        this.dispatchEvent(new CustomEvent('select', { detail: match }));
    }
}
