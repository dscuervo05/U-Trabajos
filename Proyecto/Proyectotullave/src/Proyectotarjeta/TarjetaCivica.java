package Proyectotarjeta;

public class TarjetaCivica extends TarjetaDijital{

    @Override
    public void RecargarTarjeta() {
        
    }

    @Override
    public double DescontarPasaje() {
        this.setSaldo(Saldo-2950);
        return this.getSaldo();
    }

    @Override
    public boolean Ingresar() {
        return false;
    }
    
}
