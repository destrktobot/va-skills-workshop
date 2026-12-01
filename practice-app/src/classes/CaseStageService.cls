public with sharing class CaseStageService {
    private static final List<String> STAGE_ORDER = new List<String>{
        'Intake', 'Review', 'Decision', 'Closed'
    };

    /** Moves the Case to the next Stage. Does nothing if it's already Closed. */
    public static void advance(Id caseId) {
        Case c = CaseSelector.getById(caseId);
        Integer i = STAGE_ORDER.indexOf(c.Stage__c);
        if (i < 0 || i >= STAGE_ORDER.size() - 1) {
            return;
        }
        c.Stage__c = STAGE_ORDER[i + 1];
        update as user c;
    }
}
