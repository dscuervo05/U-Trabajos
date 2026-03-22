package Proyectotarjeta;

import java.util.*;

public class Personalizada extends TarjetaDijital{
    
    public String NombrePropietario,TelefonoDeCOntacto;
    public Integer IDPropietario;
    public Date FechaDeNacimiento;
    
    Genero sexo = new Genero();
 

    @Override
    public void RecargarTarjeta() {
    }

    @Override
    public double DescontarPasaje() {
        this.setSaldo(Saldo-2950);
        return this.getSaldo();
    }
    public boolean DescontarPasaje(double Saldo){
        
        return false;
         
    }

    @Override
    public boolean Ingresar() {
        throw new UnsupportedOperationException("Not supported yet."); // Generated from nbfs://nbhost/SystemFileSystem/Templates/Classes/Code/GeneratedMethodBody
    }
    
    public float Descuento(){
        if(FechaDeNacimiento>=)
    }
    
    
}
