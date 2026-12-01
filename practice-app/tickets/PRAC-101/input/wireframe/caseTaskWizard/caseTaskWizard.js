// WIREFRAME ONLY: static mock from the designer. Not wired to data.
import { LightningElement } from 'lwc';

export default class CaseTaskWizard extends LightningElement {
    currentStep = '1';

    openTaskOptions = [
        { label: 'Gather Documents (due 12/2)', value: 'mock1' },
        { label: 'Contact Requester (due 12/5)', value: 'mock2' }
    ];
    taskTypeOptions = [
        { label: 'Gather Documents', value: 'Gather Documents' },
        { label: 'Contact Requester', value: 'Contact Requester' },
        { label: 'Review Evidence', value: 'Review Evidence' },
        { label: 'Make Decision', value: 'Make Decision' }
    ];
    assignToOptions = [
        { label: 'A person', value: 'person' },
        { label: 'A queue', value: 'queue' }
    ];

    get isStep1() { return this.currentStep === '1'; }
    get isStep2() { return this.currentStep === '2'; }
    get isStep3() { return this.currentStep === '3'; }
    get nextLabel() { return this.currentStep === '3' ? 'Save' : 'Next'; }

    next() { if (this.currentStep !== '3') this.currentStep = String(Number(this.currentStep) + 1); }
    back() { if (this.currentStep !== '1') this.currentStep = String(Number(this.currentStep) - 1); }
}
