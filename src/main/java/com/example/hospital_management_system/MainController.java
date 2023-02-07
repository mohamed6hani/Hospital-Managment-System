package com.example.hospital_management_system;

import javafx.event.ActionEvent;
import javafx.fxml.FXMLLoader;
import javafx.fxml.Initializable;
import javafx.scene.Node;
import javafx.scene.Parent;
import javafx.scene.Scene;
import javafx.stage.Stage;
import java.io.IOException;
import java.net.URL;
import java.util.Objects;
import java.util.ResourceBundle;

public class MainController implements Initializable {
    
    private static Stage stage;
    private static Scene scene;

    // ================= Pages =========================== //

    public static final String  
    LoginPage = "LoginPage.fxml",
    

    // Nurse //

    NursePage = "NursePage.fxml",
    AccountInfoNursePage = "AccountInfoNurse.fxml",
    NursePatientsInfoPage = "NursePatientInfo.fxml",
    

    // Patient //

    PatientPage = "PatientPage.fxml",
    PatientInfoPage = "PatientInfoPage.fxml",
    AccountInfoPatientPage = "AccountInfoPatient.fxml",

    // Doctor //

    DoctorPage = "DoctorPage.fxml",
    AssignTaskPage = "AssignTaskPage.fxml",
    TreatmentPage = "TreatmentPage.fxml",
    AccountInfoDoctorPage = "AccountInfoDoctor.fxml",

    // Finance //
    
    FinancePage = "FinancePage.fxml",
    FinanceReceptionInfo = "ReceptionistInfoFinance.fxml",
    FinanceNurseInfo = "NurseInfoFinance.fxml",
    FinanceInfo = "FinanceInfoFinance.fxml",
    FinanceDoctorInfo = "DoctorInfoFinance.fxml",
    FinanceAccountInfo = "AccountInfoFinance.fxml",
    FinacePatientInfo = "PatientinfoFinance.fxml",
    CreateAccount = "CreateAccount.fxml",

    // Reception //

    ReceptionistPage = "ReceptionistPage.fxml",
    ReceptionistInfoPage = "AccountInfoReceptionist.fxml",
    ReceptionAppointmentPage = "ReceptionistAppointments.fxml",
    ReceptionistDoctorInfo = "DoctorInfoPage.fxml",
    ReceptionistPatientInfo = "ReceptionistPatientInfoPage.fxml";

    private static Parent parent;

    public static void switchFunction(ActionEvent event, String Page) throws IOException, NullPointerException {
        parent = FXMLLoader.load((Objects.requireNonNull(Main.class.getResource(Page))));
        stage = (Stage)((Node)event.getSource()).getScene().getWindow();
        scene = new Scene(parent);
        stage.setScene(scene);
        stage.show();
    }
    public void switchToLogin(ActionEvent event) throws IOException {
        switchFunction(event, LoginPage);
    }

    @Override
    public void initialize(URL location, ResourceBundle resources) {
    }
}