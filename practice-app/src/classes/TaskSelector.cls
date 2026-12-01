public inherited sharing class TaskSelector {
    public static List<Task> getOpenTasksForCase(Id caseId) {
        return [
            SELECT Id, Subject, Status, Task_Type__c, OwnerId, ActivityDate
            FROM Task
            WHERE WhatId = :caseId AND IsClosed = false
            WITH USER_MODE
            ORDER BY ActivityDate ASC NULLS LAST
        ];
    }
}
