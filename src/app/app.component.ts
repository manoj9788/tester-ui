import { AbstractControl, Form, FormArray, FormBuilder, FormsModule } from '@angular/forms';
import { EditorModule } from 'primeng/editor';
import { Route, Router, RouterLink, RouterModule } from '@angular/router';
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatGridListModule } from '@angular/material/grid-list';
import { MatCardModule } from '@angular/material/card';
import { MatDialogModule } from '@angular/material/dialog';
import { MatTabsModule } from '@angular/material/tabs';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatRippleModule } from '@angular/material/core';
import { MatInputModule } from '@angular/material/input';
import { MatButtonToggleModule } from '@angular/material/button-toggle';
import { MatExpansionModule } from '@angular/material/expansion';
import { MatListModule } from '@angular/material/list';
// WebSocket URL for connecting to the Python bot server
// const WEBSOCKET_URL = 'ws://10.120.100.136:8080'; // For local testing
// const WEBSOCKET_URL = 'ws://10.120.101.34:8080'; // For local testing
const WEBSOCKET_URL = 'ws://localhost:8080';  // Your Ngrok URL

@Component({
  selector: 'app-root',
  standalone: true, // Mark this component as standalone
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css'],
  imports: [
    RouterModule, CommonModule, EditorModule, MatButtonModule, MatIconModule, CommonModule, MatGridListModule,
    MatCardModule,
    MatDialogModule,
    MatTabsModule,
    MatIconModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatRippleModule,
    MatButtonToggleModule,
    MatExpansionModule,
    MatListModule]
})
export class AppComponent {
  constructor(private route: Router) {

  }
  list = [
    { id: 'TestCasecreation', name: 'Test Case Creation', description: 'Generate relevant test cases by identifying the requirement lapses & coverage gaps.' },
    { id: 'TestDataProvisioning', name: 'Test Data Provisioning', description: 'Provision your desired test data for the given set of features or functionality being tested.' },
    { id: 'RiskbasedTesting', name: 'Risk based Testing', description: 'Select the right set of Test suite to execute based on the stage of testing, and time constraints' },
    { id: 'TestScriptGeneration', name: 'Test Script Generation', description: 'Generate test scripts for your feature, in alignment with your current framework standards' },
    { id: 'TestScriptMaintenance', name: 'Test Script Maintenance', description: 'Reduce the maintenance effort by recommending script changes in sync with app updates' },
    { id: 'DefectTriaging', name: 'Defect Triaging', description: 'Prioritize and resolve defects faster with insights on root cause analysis & prior history' },
    { id: 'GenerateJMeterScripts', name: 'Generate JMeter Scripts', description: 'Generate scripts for performance testing based on your current functional testcase' }
  ];
  // onClickWidget(item: any) {

  //   if (item.id == 'TestCasecreation') {
  //     this.route.navigate(['/testcasecreation'])
  //   }
  //   if (item.id == 'TestDataProvisioning') {

  //     this.route.navigate(['/testdataprovisioning'])
  //   }

  // }
  onClickAskYourBuddy() {
    this.route.navigate(['/askyourbuddy']);
  }
}
