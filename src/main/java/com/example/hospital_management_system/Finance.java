package com.example.hospital_management_system;

import java.sql.*;

public class Finance extends Person{

    public Finance(String username, String password) {
        super(username, password);
    }
    public Finance(
    String financeID, 
    String financeName, 
    String financeUsername, 
    String financePassword, 
    String financeEmail,
    String gender,
    String financeSalary
    ){

        super(financeUsername);
        this.Name = Name;
        this.financeId = financeID;
        this.phoneNo = phoneNo;

    }
    Finance(){}
    private String financeId;
    private String viewFinance = "SELECT * FROM Finance ";
    private String viewDoctors = "SELECT * FROM Doctor ";

    
    private String financeLogin =  "SELECT count(1) FROM Finance WHERE financeUsername = '"
    + Person.username + "' AND financePassword = '" + this.password + "'";

    public String getFinanceLogin() {
        return financeLogin;
    }
    public boolean FinanceCreateAccount(String financeID, 
                                    String financeName, 
                                    String financeUsername, 
                                    String financePassword, 
                                    String financeEmail,
                                    String gender,
                                    String financeSalary){

        Connect db = new Connect();
        Connection con = db.getConnection();
        try{
            String financeCreateAcc= "INSERT INTO Doctor VALUES ('"
            + financeID + "', '" + financeName + "', '" + financeUsername + "', '" + gender + "', '" 
            + financePassword + "','" + financeEmail + "', '" + financeSalary + ")";

            Statement stmt = con.createStatement();
            stmt.executeUpdate(financeCreateAcc);
            return true;
        }
        catch(Exception e){
            e.printStackTrace();
            e.getCause();
        }
        return false;
    }
    // ========================== Getters ====================== //
    public String getFinanceId() {
        return financeId;
    }
    public String getViewFinance() {
        return viewFinance;
    }
    public String getViewDoctors() {
        return viewDoctors;
    }
    // ========================== Setters ====================== //
    public void setViewFinance(String viewFinance) {
        this.viewFinance = viewFinance;
    }
    public void setFinanceId(String financeId) {
        this.financeId = financeId;
    }
    public void setViewDoctors(String viewDoctors) {
        this.viewDoctors = viewDoctors;
    }
    public void setFinanceLogin(String financeLogin) {
        this.financeLogin = financeLogin;
    }


    public void viewFinance() {
        Connect db = new Connect();
        Connection con = db.getConnection();
        try {
            Statement stmt = con.createStatement();
            ResultSet queryResult = stmt.executeQuery(getViewFinance());
            while(queryResult.next());

        } catch (Exception e) {
            e.printStackTrace();
            e.getCause();
        }

    }

}
