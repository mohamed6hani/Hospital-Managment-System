package com.example.hospital_management_system;

public class PatientData {
    public PatientData(String patientID,
                       String patientName,
                       String gender,
                       String patientEmail,
                       String patientUsername,
                       String patientPhoneNo,
                       String patientAddress,
                       String patientIssue,
                       String patientBloodGroup) {
        this.patientID = patientID;
        this.patientName = patientName;
        this.patientUsername = patientUsername;
        this.patientEmail = patientEmail;
        this.patientIssue = patientIssue;
        this.Gender = gender;
        this.patientAddress = patientAddress;
        this.patientBloodGroup = patientBloodGroup;
        this.patientPhoneNo = patientPhoneNo;
    }

    private String
            patientID;
    private String patientName;

    public String getPatientID() {
        return patientID;
    }

    public void setPatientID(String patientID) {
        this.patientID = patientID;
    }

    public String getPatientName() {
        return patientName;
    }

    public void setPatientName(String patientName) {
        this.patientName = patientName;
    }

    public String getPatientUsername() {
        return patientUsername;
    }

    public void setPatientUsername(String patientUsername) {
        this.patientUsername = patientUsername;
    }

    public String getPatientEmail() {
        return patientEmail;
    }

    public void setPatientEmail(String patientEmail) {
        this.patientEmail = patientEmail;
    }

    public String getPatientIssue() {
        return patientIssue;
    }

    public void setPatientIssue(String patientIssue) {
        this.patientIssue = patientIssue;
    }

    public String getGender() {
        return Gender;
    }

    public void setGender(String gender) {
        Gender = gender;
    }

    public String getPatientAddress() {
        return patientAddress;
    }

    public void setPatientAddress(String patientAddress) {
        this.patientAddress = patientAddress;
    }

    public String getPatientBloodGroup() {
        return patientBloodGroup;
    }

    public void setPatientBloodGroup(String patientBloodGroup) {
        this.patientBloodGroup = patientBloodGroup;
    }

    public String getPatientPhoneNo() {
        return patientPhoneNo;
    }

    public void setPatientPhoneNo(String patientPhoneNo) {
        this.patientPhoneNo = patientPhoneNo;
    }

    private String patientUsername;
    private String patientEmail;
    private String patientIssue;
    private String Gender;
    private String patientAddress;
    private String patientBloodGroup;
    private String patientPhoneNo;
}
