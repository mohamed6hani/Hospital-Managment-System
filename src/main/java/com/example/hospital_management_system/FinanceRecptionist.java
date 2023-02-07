package com.example.hospital_management_system;

import java.io.IOException;
import java.net.URL;
import java.util.ResourceBundle;

import javafx.event.ActionEvent;
import javafx.fxml.Initializable;

public class FinanceRecptionist implements Initializable{

    public void switchToFinance(ActionEvent event) throws NullPointerException, IOException {
        MainController.switchFunction(event, MainController.FinancePage);
    }

    @Override
    public void initialize(URL location, ResourceBundle resources) {

    }
    
}
