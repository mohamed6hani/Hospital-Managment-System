package com.example.hospital_management_system;

import javafx.event.ActionEvent;
import javafx.fxml.*;
import javafx.scene.control.*;
// import javafx.stage.*;

import java.io.IOException;
import java.net.URL;
// import java.sql.*;
import java.util.*;

public class LoginController implements Initializable {

    @FXML
    public ProgressBar progressBar;
    @FXML
    public Label roleL;
    @FXML
    public Label errorMessege;
    @FXML
    ChoiceBox<String> role;

    @FXML
    public Label errorLoginButton;

    @FXML
    public TextField loginUsername;

    @FXML
    public TextField loginPassword;

    
    String[] roles = {"Patient", "Doctor", "Nurse", "Receptionist", "Finance"};

    @Override
    public void initialize(URL url, ResourceBundle resourceBundle) {
        role.getItems().addAll(roles);
    }

    public void roleLogin(String Role, ActionEvent event, String Page) throws NullPointerException, IOException{
        if(role.getValue().equals(Role)) {
            MainController.switchFunction(event, Page);
                }
        }

    public void verified(ActionEvent event) throws NullPointerException, IOException{
        verifyPatient(event);
        verifyDoctor(event);
        verifyNurse(event);
        verifyReceptionist(event);
        verifyFinance(event);
    }
    public void setProgressBar(float sec) throws InterruptedException {
        int loop = 10;
        long second = (long) (sec * 100);
        for (float i = 0; i <= loop; i++){
            Thread.sleep(second);
            float n = i / 10;
//            System.out.println("progressBar.setProgress(" + n + ")");
            progressBar.setProgress(n);
        }
    }
    public void Login(ActionEvent event) throws NullPointerException, IOException, InterruptedException {
        if (role.getValue() != null) {
            errorMessege.setOpacity(0);
            setProgressBar(1);
            verified(event);
        }
        else {
            errorMessege.setText("Please Choose a role!");
        }
    }

    public void reload(ActionEvent event) throws NullPointerException, IOException {
        MainController.switchFunction(event, MainController.LoginPage);
    }


           // Login verification //

           
            String errorWrong = "Invalid  Email or Password, Please Try Again",
                    errorEmpty = "Please enter email and password";
      
          public void errorLoginMessege(String error) {
              errorLoginButton.setText(error);
          }
      
          

       public void verifyPatient(ActionEvent event) throws IOException{
        boolean loginVerified = !loginUsername.getText().isBlank() && !loginPassword.getText().isBlank();
        String  username = loginUsername.getText(),
                password = loginPassword.getText();

           if(loginVerified){
               Patient patient = new Patient(username, password);
               if(patient.verifyLogin(patient.getPatientlogin())){
                   roleLogin("Patient", event, MainController.PatientPage);
               }
               else{
                   errorLoginMessege(errorWrong);
               }
           }
           else{
               errorLoginMessege(errorEmpty);
           }
       }
   
       public void verifyDoctor (ActionEvent event) throws IOException {
        boolean loginverified = !loginUsername.getText().isBlank() && !loginPassword.getText().isBlank(); 
        String  username = loginUsername.getText(),
                password = loginPassword.getText();

           if(loginverified){
               Doctor doctor = new Doctor(username, password);
               if(doctor.verifyLogin(doctor.getDoctorlogin())){
                   roleLogin("Doctor", event, MainController.DoctorPage);
               }
               else{
                   errorLoginMessege(errorWrong);
               }
           }
           else{
               errorLoginMessege(errorEmpty);
           }
       }

       public void verifyNurse (ActionEvent event) throws IOException {
        boolean loginverified = !loginUsername.getText().isBlank() && !loginPassword.getText().isBlank(); 
        String  username = loginUsername.getText(),
                password = loginPassword.getText();

           if(loginverified){
               Nurse nurse = new Nurse(username, password);
               if(nurse.verifyLogin(nurse.getNurselogin())){
                   roleLogin("Nurse", event, MainController.NursePage);
               }
               else{
                   errorLoginMessege(errorWrong);
               }
           }
           else{
               errorLoginMessege(errorEmpty);
           }
       }

       public void verifyReceptionist (ActionEvent event) throws IOException {
        boolean loginverified = !loginUsername.getText().isBlank() && !loginPassword.getText().isBlank(); 
        String  username = loginUsername.getText(),
                password = loginPassword.getText();

           if(loginverified){
               Reception receptionist = new Reception(username, password);
               if(receptionist.verifyLogin(receptionist.getReceptionistlogin())){
                   roleLogin("Receptionist", event, MainController.ReceptionistPage);
               }
               else{
                   errorLoginMessege(errorWrong);
               }
           }
           else{
               errorLoginMessege(errorEmpty);
           }
       }

       public void verifyFinance (ActionEvent event) throws IOException {
        boolean loginverified = !loginUsername.getText().isBlank() && !loginPassword.getText().isBlank(); 
        String  username = loginUsername.getText(),
                password = loginPassword.getText();

           if(loginverified){
               Finance finance = new Finance(username, password);
               if(finance.verifyLogin(finance.getFinanceLogin())){
                   roleLogin("Finance", event, MainController.FinancePage);
               }
               else{
                   errorLoginMessege(errorWrong);
               }
           }
           else{
               errorLoginMessege(errorEmpty);
           }
       }
       
       // End of Login Verification //
}