package com.example.hospital_management_system;


import java.sql.*;

public class Finance extends Person{

    public Finance(String username, String password) {
        super(username, password);
    }
    Finance(){}

    private final String financeLogin =  "SELECT count(1) FROM Finance WHERE financeUsername = '"
    + Person.username + "' AND financePassword = '" + this.password + "'";


    public String getFinanceLogin() {
        return financeLogin;
    }
    public boolean FinanceCreateAccount(
                                    String financeID,
                                    String financeName, 
                                    String financeUsername, 
                                    String financePassword, 
                                    String financeEmail,
                                    String gender,
                                    String financeSalary){

        Connect db = new Connect();
        Connection con = db.getConnection();
        try{
            String financeCreateAcc= "INSERT INTO Finance VALUES ('"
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
    // ========================== Setters and Getters ====================== //
//    public String getViewFinance() {
//        return "SELECT * FROM Finance";
//    }
//    public String getViewDoctors() {
//        return "SELECT * FROM Doctor ";
//    }
//    public String getViewNurses() {
//        return "SELECT * FROM Nurse ";
//    }
//    public String getViewPatients() {
//        return "SELECT * FROM Patient ";
//    }
//    public String getViewReceptionist() {
//        return "SELECT * FROM Reception";
//    }
}
