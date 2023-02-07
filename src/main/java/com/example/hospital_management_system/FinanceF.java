package com.example.hospital_management_system;

import java.io.IOException;
import java.net.URL;
import java.util.ResourceBundle;

import javafx.collections.ObservableList;
import javafx.event.ActionEvent;
import javafx.fxml.*;
import javafx.scene.control.*;

public class FinanceF implements Initializable{

//    public static TableView<donationRequests> table_info_app;
//    public static ObservableList<donationRequests> data_table;
//
//    @FXML
//    private TableView<donationRequests> table_info;
//    @FXML
//    private TableColumn<donationRequests, String> col_id, col_name, col_Username, col_Email, col_Salary, col_gender, col_delete;

    public void switchToFinance(ActionEvent event) throws NullPointerException, IOException {
        MainController.switchFunction(event, MainController.FinancePage);
    }

    @Override
    public void initialize(URL location, ResourceBundle resources) {

    }

    
}
