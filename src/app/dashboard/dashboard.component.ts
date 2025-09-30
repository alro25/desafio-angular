import { Component, OnDestroy, OnInit } from '@angular/core';
import { DashboardService } from '../services/dashboard.service';
import { Veiculo } from '../models/veiculo.model';
import { VehicleData } from '../models/vehicleData.model';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { CarroVin } from '../utils/carroVinInterface';
import {  Subscription } from 'rxjs';
import { MenuComponent } from "../menu/menu.component";

@Component({
  selector: 'app-dashboard',
  imports: [ReactiveFormsModule, CommonModule, MenuComponent],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css'
})
export class DashboardComponent implements OnInit, OnDestroy {
  vehicles: Veiculo[] = [];
  selectedVehicle!: Veiculo;
  vehicleData!: VehicleData;

  carVin!: CarroVin;
  reqVin!: Subscription;

  selectCarForms = new FormGroup({
    carId: new FormControl(''),
  });

  vinForm = new FormGroup({
    vin: new FormControl(''),
  });

  onChange() {
    this.vinForm.controls.vin.valueChanges.subscribe((value) => {
      if (value) {
        this.reqVin = this.dashboardservice.buscarVin(value as string).subscribe((res) => {
          this.vinForm.controls.vin.setValue(res.vin);          
        });
      }
    });
  }

  constructor(private dashboardservice: DashboardService) { }

  // Getter para facilitar acesso ao VIN
  get selectedVehicleVin(): string {
    return this.selectedVehicle?.vin || '';
  }

  ngOnInit(): void {
    this.dashboardservice.getVehicles().subscribe((res) => {
      console.log('Veículos carregados:', res.vehicles);
      this.vehicles = res.vehicles;
    });

    this.selectCarForms.controls.carId.valueChanges.subscribe((id) => {
      console.log('ID selecionado:', id);
      this.selectedVehicle = this.vehicles.find(v => v.id === Number(id))!;
      
      console.log('Veículo selecionado:', this.selectedVehicle);
      
      if (this.selectedVehicle) {
        console.log('VIN enviado para busca:', this.selectedVehicle.vin);
        
        this.dashboardservice.buscarVin(this.selectedVehicle.vin).subscribe({
          next: (res) => {
            console.log('Resposta completa do backend:', res);
            console.log('VIN recebido:', res.vin);
            this.carVin = res;
            this.vinForm.controls.vin.setValue(res.vin, { emitEvent: false });
            this.vinForm.controls.vin.setValue(this.selectedVehicle.vin, { emitEvent: false });
          },
          error: (error) => {
            console.error('Erro ao buscar VIN:', error);
          }
        });
      }
    });
    
  }

  ngOnDestroy(): void {
    if (this.reqVin) {
      this.reqVin.unsubscribe();
    }
  }
  
  }

