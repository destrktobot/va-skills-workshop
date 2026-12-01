public inherited sharing class CaseSelector {
    public static Case getById(Id caseId) {
        return [
            SELECT Id, CaseNumber, Subject, Stage__c, Request_Type__c, OwnerId, ContactId
            FROM Case
            WHERE Id = :caseId
            WITH USER_MODE
            LIMIT 1
        ];
    }
}
