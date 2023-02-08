package com.example.hospital_management_system;

public class FinanceData {
    public FinanceData(String financeID, String financeName, String financeUsername, String financeEmail, String gender, String financeSalary) {
        this.financeID = financeID;
        this.financeName = financeName;
        this.financeUsername = financeUsername;
        this.financeEmail = financeEmail;
        this.gender = gender;
        this.financeSalary = financeSalary;
    }

    public String getFinanceID() {
        return financeID;
    }

    public void setFinanceID(String financeID) {
        this.financeID = financeID;
    }

    public String getFinanceName() {
        return financeName;
    }

    public void setFinanceName(String financeName) {
        this.financeName = financeName;
    }

    public String getFinanceUsername() {
        return financeUsername;
    }

    public void setFinanceUsername(String financeUsername) {
        this.financeUsername = financeUsername;
    }

    public String getFinanceEmail() {
        return financeEmail;
    }

    public void setFinanceEmail(String financeEmail) {
        this.financeEmail = financeEmail;
    }

    public String getGender() {
        return gender;
    }

    public void setGender(String gender) {
        this.gender = gender;
    }

    public String getFinanceSalary() {
        return financeSalary;
    }

    public void setFinanceSalary(String financeSalary) {
        this.financeSalary = financeSalary;
    }
    String financeID;
    String financeName;
    String financeUsername;
    String financeEmail;
    String gender;
    String financeSalary;
}
