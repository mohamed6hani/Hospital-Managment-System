package com.example.hospital_management_system;

import java.io.IOException;
import java.net.URL;
import java.sql.*;
import java.util.ResourceBundle;

import javafx.collections.FXCollections;
import javafx.collections.ObservableList;
import javafx.event.ActionEvent;
import javafx.fxml.*;
import javafx.scene.control.*;
import javafx.scene.control.cell.PropertyValueFactory;

public class FinanceF implements Initializable{
    ObservableList<FinanceData> FinanceData1;
    @FXML
    private TableView<FinanceData> table_info;
    @FXML
    private TableColumn<FinanceData, String> col_id;
    @FXML
    private TableColumn<FinanceData, String> col_username;
    @FXML
    private TableColumn<FinanceData, String> col_name;
    @FXML
    private TableColumn<FinanceData, String> col_email;
    @FXML
    private TableColumn<FinanceData, String> col_gender;
    @FXML
    private TableColumn<FinanceData, String> col_salary;
    @FXML
//    private TableColumn<FinanceData, Button> col_remove;

    @Override
    public void initialize(URL url, ResourceBundle resourceBundle) {
        FinanceData1 = FXCollections.observableArrayList();
        setTable();
        loadFinance();
    }
    public void switchToFinance(ActionEvent event) throws NullPointerException, IOException {
        MainController.switchFunction(event, MainController.FinancePage);
    }

    private void setTable(){
        col_id.setCellValueFactory(new PropertyValueFactory<>("financeID"));
        col_name.setCellValueFactory(new PropertyValueFactory<>("financeName"));
        col_username.setCellValueFactory(new PropertyValueFactory<>("financeUsername"));
        col_email.setCellValueFactory(new PropertyValueFactory<>("financeEmail"));
        col_salary.setCellValueFactory(new PropertyValueFactory<>("financeSalary"));
        col_gender.setCellValueFactory(new PropertyValueFactory<>("Gender"));
    }
    public void loadFinance(){
        String viewFinance = "SELECT * FROM Finance";
        try {
            Connect db = new Connect();
            PreparedStatement pstmt = db.getConnection().prepareStatement(viewFinance);
            ResultSet rs = pstmt.executeQuery();
            while (rs.next()) {
                FinanceData1.add(new FinanceData(
                        ""+rs.getInt(1),
                        rs.getString(2),
                        rs.getString(3),
                        rs.getString(5),
                        rs.getString(6),
                        ""+rs.getDouble(7)));
            }
        }
        catch (SQLException e) {
            throw new RuntimeException(e);
        }
        table_info.setItems(FinanceData1);
        table_info.setEditable(false);
//        table_info.setFixedCellSize(0);
        table_info.setColumnResizePolicy(TableView.CONSTRAINED_RESIZE_POLICY);
    }
}