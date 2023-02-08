package com.example.hospital_management_system;

import java.io.IOException;
import java.net.URL;
import java.util.ResourceBundle;
import javafx.event.ActionEvent;
import javafx.fxml.FXML;
import javafx.fxml.Initializable;
import javafx.scene.control.*;
import javafx.scene.layout.Pane;
import javafx.scene.paint.Color;

public class CreateAccount implements Initializable{
    @FXML
    ChoiceBox<String> role;

    @FXML
    ChoiceBox<String> GenderBox;

    @FXML
    ChoiceBox<String> bloodBox;

    @FXML
    private Button create;
    @FXML
    private Label roleL;
    @FXML
    private Pane pane;
    @FXML
    private Pane paneBlack;
    @FXML
    private Button action;
   
    @FXML
    private TextField id;
    @FXML
    private TextField name;
    @FXML
    private TextField Email;
    @FXML
    private TextField Password;
    @FXML
    private TextField PhoneNo;
    @FXML
    private TextField Username;
    @FXML
    private TextField Salary;
    @FXML
    private TextField specialize;
    @FXML
    private TextField Address;
    @FXML
    private TextField patientIssue; 
    
    @FXML
    private Label errorUsername;
    @FXML
    private Label errorName;
    @FXML
    private Label errorPassword;
    @FXML
    private Label errorSalary;
    @FXML
    private Label errorEmail;
    @FXML
    private Label errorPhoneNumber;
    @FXML
    private Label errorBloodGroup;
    @FXML
    private Label errorGender;
    @FXML
    private Label errorRole;
    @FXML
    private Label errorPatientIssue;
    @FXML
    private Label errorAddress;
    @FXML
    private Label errorId;
    @FXML
    private Label errorSpecialize;
    @FXML
    private Label label;


    final String[] roles = {"Patient", "Doctor", "Nurse", "Receptionist", "Finance"};

    final String[] gender = {"Male", "Female"};

    final String[] BloodType = {"A+", "A-", "B+", "B-", "O+", "O-", "AB+", "AB-"};

    @Override
    public void initialize(URL location, ResourceBundle resources) {
        role.getItems().addAll(roles);
        GenderBox.getItems().addAll(gender);
        bloodBox.getItems().addAll(BloodType);
    }

    public void switchToFinance(ActionEvent event) throws NullPointerException, IOException {
        MainController.switchFunction(event, MainController.FinancePage);
    }

    public void isEmpty(Boolean isBoolean, Label error, String errorMessages){
        if(isBoolean){
            error.setOpacity(1);
            error.setText(errorMessages);
            return;
        }
        error.setOpacity(0);

    }
    public void ifThe(String notSelected, Label error, String messages) {

        if (notSelected == null) {
            error.setOpacity(1);
            error.setText(messages);
            return;
        }
        error.setOpacity(0);

    }

    public void action(){
        String person = role.getValue();
        if (person != null) {
            action.setOpacity(0);
            action.setDisable(true);
            role.setOpacity(0);
            role.setDisable(true);
            roleL.setOpacity(0);
            pane.setDisable(true);
            paneBlack.setOpacity(0);
            paneBlack.setDisable(true);

            if(person.equals("Doctor")){
                availabilityForDoctors();
            }
            if(person.equals("Patient")){
                availabilityForPatients();
            }
            if(person.equals("Nurse")){
                availabilityForNurse();
            }
            if(person.equals("Receptionist")){
                availabilityForReceptionist();
            }
            if (person.equals("Finance")) {
                availabilityForFinance();
            }
        }
        else {
            errorRole.setText("Please choose a role!");
        }

        
}
    public void Create(){
        String Role = role.getValue();
        if(Role.equals("Patient")){
            if(!checkErrorsForPatients()){
                PatientCreate();
            }
        }
        if(Role.equals("Doctor")){
            if(!checkErrorsForDoctors()){
                doctorCreate();
            }
        }
        if(Role.equals("Nurse")){
            if(!checkErrorsForNurse()){
                NurseCreate();
            }
        }
        if(Role.equals("Finance")){
            if(!checkErrorsForFinance()){
                FinanceCreate();
            }
        }
        if (Role.equals("Receptionist")){
            if(!checkErrorsForReceptionist()){
                ReceptionistCreate();
            }
        }
    }
    // ============================================ Availability ===================================================== //

    public void availabilityForDoctors(){
        bloodBox.setOpacity(0.5);
        bloodBox.setDisable(true);

        patientIssue.setOpacity(0.5);
        patientIssue.setDisable(true);

        Address.setOpacity(0.5);
        Address.setDisable(true);

    }

    public void availabilityForPatients(){
        specialize.setOpacity(0.5);
        specialize.setDisable(true);

        Salary.setOpacity(0.5);
        Salary.setDisable(true);
    }
    public void availabilityForFinance(){
        bloodBox.setOpacity(0.5);
        bloodBox.setDisable(true);

        patientIssue.setOpacity(0.5);
        patientIssue.setDisable(true);

        Address.setOpacity(0.5);
        Address.setDisable(true);

        PhoneNo.setOpacity(0.5);
        PhoneNo.setDisable(true);

        specialize.setOpacity(0.5);
        specialize.setDisable(true);
        
    }
    public void availabilityForReceptionist(){
        bloodBox.setOpacity(0.5);
        bloodBox.setDisable(true);

        patientIssue.setOpacity(0.5);
        patientIssue.setDisable(true);

        Address.setOpacity(0.5);
        Address.setDisable(true);

        Salary.setOpacity(0.5);
        Salary.setDisable(true);

        specialize.setOpacity(0.5);
        specialize.setDisable(true);
        
    }
    public void availabilityForNurse(){
        bloodBox.setOpacity(0.5);
        bloodBox.setDisable(true);

        patientIssue.setOpacity(0.5);
        patientIssue.setDisable(true);

        Address.setOpacity(0.5);
        Address.setDisable(true);

        specialize.setOpacity(0.5);
        specialize.setDisable(true);
        
    }


    // ============================================= CREATE ACCOUNTS ================================================= //

    public void doctorCreate(){
        Doctor d = new Doctor();
        if(d.DoctorCreateAcc(id.getText(), name.getText(), GenderBox.getValue(), Email.getText(), Password.getText(), PhoneNo.getText(), 
        Username.getText(), Salary.getText(), specialize.getText())){

            label.setTextFill(Color.GREEN);
            label.setText("Doctor Successfully Added!");
        }
        else{
            label.setTextFill(Color.RED);
            label.setText("Failed...");
        }
    }

    public void PatientCreate(){
        Patient p = new Patient();
        if(p.PatientCreateAcc(id.getText(), name.getText(), GenderBox.getValue(), Email.getText(), Password.getText(), PhoneNo.getText(), 
        Username.getText(), Address.getText(), patientIssue.getText(), bloodBox.getValue())){

            label.setTextFill(Color.GREEN);
            label.setText("Patient Successfully Added!");
        }
        else{
            label.setTextFill(Color.RED);
            label.setText("Failed...");
        }
    }
    public void NurseCreate(){
        Nurse n = new Nurse();
        if(n.NurseCreateAccount(id.getText(), name.getText(), GenderBox.getValue(), Email.getText(), Username.getText(),
        Password.getText(), PhoneNo.getText(), Salary.getText())){

            label.setTextFill(Color.GREEN);
            label.setText("Nurse Successfully Added!");
        }
        else{
            label.setTextFill(Color.RED);
            label.setText("Failed...");
        }

    }

    public void ReceptionistCreate(){
        Reception r = new Reception();
        if(r.ReceptionistCreateAccount(id.getText(), name.getText(), Email.getText(), Username.getText(),
        Password.getText(), GenderBox.getValue(), PhoneNo.getText())){

            label.setTextFill(Color.GREEN);
            label.setText("Receptionist Successfully Added!");
        }
        else{
            label.setTextFill(Color.RED);
            label.setText("Failed...");
        }

    }

    public void FinanceCreate(){
        Finance f = new Finance();
        if(f.FinanceCreateAccount(id.getText(), name.getText(), Username.getText(),
        Password.getText(), Email.getText(), GenderBox.getValue(), PhoneNo.getText())){

            label.setTextFill(Color.GREEN);
            label.setText("Finance Successfully Added!");
        }
        else{
            label.setTextFill(Color.RED);
            label.setText("Failed...");
        }

    }
    
    // =========================================== CHECKS FOR ERRORS ================================================ //

    public boolean checkErrorsForPatients(){
        Boolean Username_isEmpty = Username.getText().isBlank();
        Boolean Password_isEmpty = Password.getText().isBlank();
        Boolean email_isEmpty = Email.getText().isBlank();
        Boolean PhoneNumber_isEmpty = PhoneNo.getText().isBlank();
        Boolean Name_IsEmpty = name.getText().isBlank();
        Boolean ID_isEmpty = id.getText().isBlank();
        Boolean Address_isEmpty = Address.getText().isBlank();
        Boolean PatientIssue_isEmpty = patientIssue.getText().isBlank();
        String bloodBox_isNotSelected = bloodBox.getValue();

        isEmpty(Username_isEmpty, errorUsername, "Please enter an username!");
        isEmpty(Password_isEmpty, errorPassword, "Please enter an Password!");
        isEmpty(email_isEmpty, errorEmail, "Please enter an Email!");
        isEmpty(PhoneNumber_isEmpty, errorPhoneNumber, "Please assign a Phone Number!");
        isEmpty(Name_IsEmpty, errorName, "Please enter a name!");
        isEmpty(PatientIssue_isEmpty, errorPatientIssue, "Please enter the patient issue!");
        isEmpty(ID_isEmpty, errorId, "Please enter an ID!");
        isEmpty(Address_isEmpty, errorAddress, "Please enter the address!");
        ifThe(bloodBox_isNotSelected, errorBloodGroup, "Please choose a Blood Type!");

        return false;
    }
    public boolean checkErrorsForDoctors(){
        Boolean Username_isEmpty = Username.getText().isBlank();
        Boolean Password_isEmpty = Password.getText().isBlank();
        Boolean email_isEmpty = Email.getText().isBlank();
        Boolean PhoneNumber_isEmpty = PhoneNo.getText().isBlank();
        Boolean Name_IsEmpty = name.getText().isBlank();
        Boolean Salary_IsEmpty = Salary.getText().isBlank();
        Boolean ID_isEmpty = id.getText().isBlank();
        Boolean specialize_isEmpty = specialize.getText().isBlank();
        String roleBox_isNotSelected = role.getValue();
        String gender_isNotSelected = GenderBox.getValue();
         
        isEmpty(Username_isEmpty, errorUsername, "Please enter an username!");
        isEmpty(Password_isEmpty, errorPassword, "Please enter an Password!");
        isEmpty(email_isEmpty, errorEmail, "Please enter an Email!");
        isEmpty(PhoneNumber_isEmpty, errorPhoneNumber, "Please assign a Phone Number!");
        isEmpty(Name_IsEmpty, errorName, "Please enter a name!");
        isEmpty(Salary_IsEmpty, errorSalary, "Please enter a salary!");
        isEmpty(ID_isEmpty, errorId, "Please enter an ID!");
        isEmpty(specialize_isEmpty, errorSpecialize, "Please enter a specialize!");
        ifThe(roleBox_isNotSelected, errorRole, "Please choose a role!");
        ifThe(gender_isNotSelected, errorGender, "Please choose a gender!");
        return false;
    }
    public boolean checkErrorsForNurse(){
        Boolean Username_isEmpty = Username.getText().isBlank();
        Boolean Password_isEmpty = Password.getText().isBlank();
        Boolean email_isEmpty = Email.getText().isBlank();
        Boolean PhoneNumber_isEmpty = PhoneNo.getText().isBlank();
        Boolean Name_IsEmpty = name.getText().isBlank();
        Boolean Salary_IsEmpty = Salary.getText().isBlank();
        Boolean ID_isEmpty = id.getText().isBlank();

        isEmpty(Username_isEmpty, errorUsername, "Please enter an username!");
        isEmpty(Password_isEmpty, errorPassword, "Please enter an Password!");
        isEmpty(email_isEmpty, errorEmail, "Please enter an Email!");
        isEmpty(PhoneNumber_isEmpty, errorPhoneNumber, "Please assign a Phone Number!");
        isEmpty(Name_IsEmpty, errorName, "Please enter a name!");
        isEmpty(Salary_IsEmpty, errorSalary, "Please enter a salary!");
        isEmpty(ID_isEmpty, errorId, "Please enter an ID!");
        return false;
    }

    public boolean checkErrorsForReceptionist(){
        Boolean Username_isEmpty = Username.getText().isBlank();
        Boolean Password_isEmpty = Password.getText().isBlank();
        Boolean email_isEmpty = Email.getText().isBlank();
        Boolean PhoneNumber_isEmpty = PhoneNo.getText().isBlank();
        Boolean Name_IsEmpty = name.getText().isBlank();
        Boolean ID_isEmpty = id.getText().isBlank();

        isEmpty(Username_isEmpty, errorUsername, "Please enter an username!");
        isEmpty(Password_isEmpty, errorPassword, "Please enter an Password!");
        isEmpty(email_isEmpty, errorEmail, "Please enter an Email!");
        isEmpty(PhoneNumber_isEmpty, errorPhoneNumber, "Please assign a Phone Number!");
        isEmpty(Name_IsEmpty, errorName, "Please enter a name!");
        isEmpty(ID_isEmpty, errorId, "Please enter an ID!");
        return false;
    }

    public boolean checkErrorsForFinance(){
        Boolean Username_isEmpty = Username.getText().isBlank();
        Boolean Password_isEmpty = Password.getText().isBlank();
        Boolean email_isEmpty = Email.getText().isBlank();
        Boolean Name_IsEmpty = name.getText().isBlank();
        Boolean Salary_IsEmpty = Salary.getText().isBlank();
        Boolean ID_isEmpty = id.getText().isBlank();

        isEmpty(Username_isEmpty, errorUsername, "Please enter an username!");
        isEmpty(Password_isEmpty, errorPassword, "Please enter an Password!");
        isEmpty(email_isEmpty, errorEmail, "Please enter an Email!");
        isEmpty(Name_IsEmpty, errorName, "Please enter a name!");
        isEmpty(Salary_IsEmpty, errorSalary, "Please enter a salary!");
        isEmpty(ID_isEmpty, errorId, "Please enter an ID!");
        return false;
    }
    
}
