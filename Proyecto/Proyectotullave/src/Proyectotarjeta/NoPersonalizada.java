package Proyectotarjeta;

public class NoPersonalizada extends TarjetaDijital{

    @Override
    public void RecargarTarjeta() {
    }

    @Override
    public double DescontarPasaje() {
        this.setSaldo(Saldo-2950);
        return this.getSaldo();
    }
    public boolean DescontarPasaje(double saldo){
        return false;
    }

    @Override
    public boolean Ingresar() {
        throw new UnsupportedOperationException("Not supported yet."); // Generated from nbfs://nbhost/SystemFileSystem/Templates/Classes/Code/GeneratedMethodBody
    }
    
}
