package com.example.hospital_management_system;

import java.io.IOException;
import java.net.URL;
import java.sql.*;
import java.util.ResourceBundle;
import javafx.event.ActionEvent;
import javafx.fxml.*;
import javafx.scene.control.*;

public class AccountInfoFinance implements Initializable{
    @FXML
    protected Label financeID;
    @FXML
    protected Label financeName;
    @FXML
    protected Label financeUsername; 
    @FXML
    protected Label gender; 
    @FXML
    protected Label financeSalary;

    public void switchToFinance(ActionEvent event) throws NullPointerException, IOException {
        MainController.switchFunction(event, MainController.FinancePage);
    }

    @Override
    public void initialize(URL location, ResourceBundle resources) {

    }
    public void getData(){
        try {

            String sql = "SELECT * FROM Finance WHERE financeUsername = '" + Person.username + "'";
            Connect con = new Connect();
            Connection conn = con.getConnection();
            Statement state = conn.prepareStatement(sql);
            ResultSet rs = state.executeQuery(sql);
    
            if (rs.next()) {
                String financeId = rs.getString(1);
                String financeName1 = rs.getString(2);
                String gender1 = rs.getString(6);
                String financeUsername1 = rs.getString(3);
                String financeSalary1 = rs.getString(7);
    
                financeID.setText(financeId);
                financeName.setText(financeName1);
                financeUsername.setText(financeUsername1);
                gender.setText(gender1);
                financeSalary.setText("$" + financeSalary1);
            }
    
            
            else {
                System.out.println("No data found!");
            }
    
        } catch (Exception e) {
            System.out.println("ERROR: " + e);
    
        }
    
}
    
}
