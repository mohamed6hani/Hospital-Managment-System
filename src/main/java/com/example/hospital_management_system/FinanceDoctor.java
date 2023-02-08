package com.example.hospital_management_system;

import java.io.IOException;
import java.net.URL;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.SQLException;
import java.util.ResourceBundle;

import javafx.collections.FXCollections;
import javafx.collections.ObservableList;
import javafx.event.ActionEvent;
import javafx.fxml.FXML;
import javafx.fxml.Initializable;
import javafx.scene.control.TableColumn;
import javafx.scene.control.TableView;
import javafx.scene.control.cell.PropertyValueFactory;

public class FinanceDoctor implements Initializable{
    public void switchToFinance(ActionEvent event) throws NullPointerException, IOException {
        MainController.switchFunction(event, MainController.FinancePage);
    }
    ObservableList<doctorData> doctorData1;
    @FXML
    private TableView<doctorData> table_info;
    @FXML
    private TableColumn<doctorData, String> col_id;
    @FXML
    private TableColumn<doctorData, String> col_username;
    @FXML
    private TableColumn<doctorData, String> col_name;
    @FXML
    private TableColumn<doctorData, String> col_email;
    @FXML
    private TableColumn<doctorData, String> col_gender;
    @FXML
    private TableColumn<doctorData, String> col_phoneNo;
    @FXML
    private TableColumn<doctorData, String> col_specialized;
    @FXML
    private TableColumn<doctorData, String> col_Salary;

    private void setTable(){
        col_id.setCellValueFactory(new PropertyValueFactory<>("doctorID"));
        col_name.setCellValueFactory(new PropertyValueFactory<>("doctorName"));
        col_username.setCellValueFactory(new PropertyValueFactory<>("doctorUsername"));
        col_email.setCellValueFactory(new PropertyValueFactory<>("doctorEmail"));
        col_gender.setCellValueFactory(new PropertyValueFactory<>("Gender"));
        col_phoneNo.setCellValueFactory(new PropertyValueFactory<>("doctorPhoneNo"));
        col_Salary.setCellValueFactory(new PropertyValueFactory<>("doctorSalary"));
        col_specialized.setCellValueFactory(new PropertyValueFactory<>("specialized"));
    }
    public void loadDoctor(){
        String viewDoctor = "SELECT * FROM Doctor";
        try {
            Connect db = new Connect();
            PreparedStatement pstmt = db.getConnection().prepareStatement(viewDoctor);
            ResultSet rs = pstmt.executeQuery();
            while (rs.next()) {
                doctorData1.add(new doctorData(
                        ""+rs.getInt(1),
                        rs.getString(2),
                        rs.getString(3),
                        rs.getString(4),
                        rs.getString(5),
                        rs.getString(6),
                        ""+rs.getInt(8),
                        ""+rs.getDouble(9)
                ));
            }
        }
        catch (SQLException e) {
            throw new RuntimeException(e);
        }
        table_info.setItems(doctorData1);
        table_info.setEditable(false);
    }

    @Override
    public void initialize(URL location, ResourceBundle resources) {
        doctorData1 = FXCollections.observableArrayList();
        setTable();
        loadDoctor();
    }
}
