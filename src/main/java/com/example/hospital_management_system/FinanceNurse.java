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

public class FinanceNurse implements Initializable{

    public void switchToFinance(ActionEvent event) throws NullPointerException, IOException {
        MainController.switchFunction(event, MainController.FinancePage);
    }
    ObservableList<nurseData> nurseData1;
    @FXML
    private TableView<nurseData> table_info;
    @FXML
    private TableColumn<nurseData, String> col_id;
    @FXML
    private TableColumn<nurseData, String> col_username;
    @FXML
    private TableColumn<nurseData, String> col_name;
    @FXML
    private TableColumn<nurseData, String> col_email;
    @FXML
    private TableColumn<nurseData, String> col_gender;
    @FXML
    private TableColumn<nurseData, String> col_salary;
    @FXML
    private TableColumn<nurseData, String> col_phoneNo;


    private void setTable(){
        col_id.setCellValueFactory(new PropertyValueFactory<>("nurseID"));
        col_name.setCellValueFactory(new PropertyValueFactory<>("nurseName"));
        col_username.setCellValueFactory(new PropertyValueFactory<>("nurseUsername"));
        col_email.setCellValueFactory(new PropertyValueFactory<>("nurseEmail"));
        col_gender.setCellValueFactory(new PropertyValueFactory<>("Gender"));
        col_phoneNo.setCellValueFactory(new PropertyValueFactory<>("nursePhoneNo"));
        col_salary.setCellValueFactory(new PropertyValueFactory<>("nurseSalary"));
    }
    public void loadNurse(){
        String viewNurse = "SELECT * FROM Nurse";
        try {
            Connect db = new Connect();
            PreparedStatement pstmt = db.getConnection().prepareStatement(viewNurse);
            ResultSet rs = pstmt.executeQuery();
            while (rs.next()) {
                nurseData1.add(new nurseData(
                        ""+rs.getInt(1),
                        rs.getString(2),
                        rs.getString(3),
                        rs.getString(4),
                        rs.getString(5),
                        ""+rs.getInt(7),
                        ""+rs.getDouble(8)));
            }
        }
        catch (SQLException e) {
            throw new RuntimeException(e);
        }
        table_info.setItems(nurseData1);
        table_info.setEditable(false);
    }

    @Override
    public void initialize(URL location, ResourceBundle resources) {
        nurseData1 = FXCollections.observableArrayList();
        setTable();
        loadNurse();
    }

}
