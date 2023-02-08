package com.example.hospital_management_system;

import javafx.collections.FXCollections;
import javafx.collections.ObservableList;
import javafx.event.ActionEvent;
import javafx.fxml.FXML;
import javafx.fxml.Initializable;
import javafx.scene.control.TableColumn;
import javafx.scene.control.TableView;
import javafx.scene.control.cell.PropertyValueFactory;

import java.io.IOException;
import java.net.URL;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.SQLException;
import java.util.ResourceBundle;

public class FinancePatientData implements Initializable{

    public void switchToFinance(ActionEvent event) throws NullPointerException, IOException {
        MainController.switchFunction(event, MainController.FinancePage);
    }
    ObservableList<PatientData> PatientData1;
    @FXML
    private TableView<PatientData> table_info;
    @FXML
    private TableColumn<PatientData, String> col_id;
    @FXML
    private TableColumn<PatientData, String> col_username;
    @FXML
    private TableColumn<PatientData, String> col_name;
    @FXML
    private TableColumn<PatientData, String> col_email;
    @FXML
    private TableColumn<PatientData, String> col_gender;
    @FXML
    private TableColumn<PatientData, String> col_bloodG;
    @FXML
    private TableColumn<PatientData, String> col_address;
    @FXML
    private TableColumn<PatientData, String> col_issue;
    @FXML
    private TableColumn<PatientData, String> col_phoneNo;


        private void setTable(){
            col_id.setCellValueFactory(new PropertyValueFactory<>("patientID"));
            col_name.setCellValueFactory(new PropertyValueFactory<>("patientName"));
            col_username.setCellValueFactory(new PropertyValueFactory<>("patientUsername"));
            col_email.setCellValueFactory(new PropertyValueFactory<>("patientEmail"));
            col_issue.setCellValueFactory(new PropertyValueFactory<>("patientIssue"));
            col_gender.setCellValueFactory(new PropertyValueFactory<>("Gender"));
            col_address.setCellValueFactory(new PropertyValueFactory<>("patientAddress"));
            col_bloodG.setCellValueFactory(new PropertyValueFactory<>("patientBloodGroup"));
            col_phoneNo.setCellValueFactory(new PropertyValueFactory<>("patientPhoneNo"));
        }
        public void loadPatient(){
            String viewPatient = "SELECT * FROM Patient";
            try {
                Connect db = new Connect();
                PreparedStatement pstmt = db.getConnection().prepareStatement(viewPatient);
                ResultSet rs = pstmt.executeQuery();
                while (rs.next()) {
                    PatientData1.add(new PatientData(
                            ""+rs.getInt(1),
                            rs.getString(2),
                            rs.getString(3),
                            rs.getString(4),
                            rs.getString(5),
                            rs.getString(7),
                            rs.getString(8),
                            rs.getString(9),
                            rs.getString(10)
                    ));
                }
            }
            catch (SQLException e) {
                throw new RuntimeException(e);
            }
            table_info.setItems(PatientData1);
            table_info.setEditable(false);
        }

    @Override
    public void initialize(URL location, ResourceBundle resources) {
        PatientData1 = FXCollections.observableArrayList();
        setTable();
        loadPatient();
    }
}
