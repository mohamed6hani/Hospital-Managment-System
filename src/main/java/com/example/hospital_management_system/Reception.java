package com.example.hospital_management_system;

import java.sql.*;

public class Reception extends Person{

    public Reception(String username, String password) {
        super(username, password);
    }

    Reception(){}

    private String receptionistlogin =  "SELECT count(1) FROM Receptionist WHERE recepUsername = '" 
    + Person.username + "' AND recepPassword = '" + this.password + "'";

    public String getReceptionistlogin() {
        return receptionistlogin;
    }
    public boolean ReceptionistCreateAccount(String recepID, 
                                            String recepName, 
                                            String recepEmail, 
                                            String recepUsername, 
                                            String recepPassword, 
                                            String gender, 
                                            String recepPhoneNo
                                            ){
    Connect db = new Connect();
    Connection con = db.getConnection();
    try{
    String ReceptionistCreateAcc= "INSERT INTO Patient VALUES ('"
    + recepID + "', '" + recepName + "', '" + recepEmail + "', '" + recepUsername + "', '" 
    + recepPassword + "','" + gender + "', '" + recepPhoneNo + ")";

    Statement stmt = con.createStatement();
    stmt.executeUpdate(ReceptionistCreateAcc);
        return true;
    }
    catch(Exception E){
        E.printStackTrace();
        E.getCause();
    }
    return false;

}
    
}
