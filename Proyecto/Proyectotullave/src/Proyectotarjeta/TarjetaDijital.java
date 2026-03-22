package Proyectotarjeta;

import java.util.*;

public  abstract class TarjetaDijital {
  
    public Double Saldo;
    public Date FechaDeUSo;
    public Integer numerodetarjeta;
    
    
    public abstract void RecargarTarjeta();
    public abstract double DescontarPasaje();
    public abstract boolean Ingresar();

   
  
    public Double getSaldo() {
        return Saldo;
    }

    public void setSaldo(Double Saldo) {
        this.Saldo = Saldo;
    }

    public Date getFechaDeUSo() {
        return FechaDeUSo;
    }

    public void setFechaDeUSo(Date FechaDeUSo) {
        this.FechaDeUSo = FechaDeUSo;
    }

    public Integer getNumerodetarjeta() {
        return numerodetarjeta;
    }

    public void setNumerodetarjeta(Integer numerodetarjeta) {
        this.numerodetarjeta = numerodetarjeta;
    }

}
