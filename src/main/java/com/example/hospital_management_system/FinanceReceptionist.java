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

public class FinanceReceptionist implements Initializable{
    public void switchToFinance(ActionEvent event) throws NullPointerException, IOException {
        MainController.switchFunction(event, MainController.FinancePage);
    }
    ObservableList<recepData> recepData1;
    @FXML
    private TableView<recepData> table_info;
    @FXML
    private TableColumn<recepData, String> col_id;
    @FXML
    private TableColumn<recepData, String> col_username;
    @FXML
    private TableColumn<recepData, String> col_name;
    @FXML
    private TableColumn<recepData, String> col_email;
    @FXML
    private TableColumn<recepData, String> col_gender;
    @FXML
    private TableColumn<recepData, String> col_phoneNo;


    private void setTable(){
        col_id.setCellValueFactory(new PropertyValueFactory<>("recepID"));
        col_name.setCellValueFactory(new PropertyValueFactory<>("recepName"));
        col_username.setCellValueFactory(new PropertyValueFactory<>("recepUsername"));
        col_email.setCellValueFactory(new PropertyValueFactory<>("recepEmail"));
        col_gender.setCellValueFactory(new PropertyValueFactory<>("Gender"));
        col_phoneNo.setCellValueFactory(new PropertyValueFactory<>("recepPhoneNo"));
    }
    public void loadRecep(){
        String viewRecep = "SELECT * FROM Receptionist";
        try {
            Connect db = new Connect();
            PreparedStatement pstmt = db.getConnection().prepareStatement(viewRecep);
            ResultSet rs = pstmt.executeQuery();
            while (rs.next()) {
                recepData1.add(new recepData(
                        ""+rs.getInt(1),
                        rs.getString(2),
                        rs.getString(3),
                        rs.getString(4),
                        rs.getString(6),
                        ""+rs.getInt(7)));
            }
        }
        catch (SQLException e) {
            throw new RuntimeException(e);
        }
        table_info.setItems(recepData1);
        table_info.setEditable(false);
    }

    @Override
    public void initialize(URL location, ResourceBundle resources) {
        recepData1 = FXCollections.observableArrayList();
        setTable();
        loadRecep();
    }
    
}
