package com.ct.wallet.dto;
 
import java.math.BigDecimal;
 
public class CreateWalletRequest {
 
    private String currency;
    private String accountNumber;
    private String nickname;
    private BigDecimal initialBalance;
    private String purpose;
 
    public String getCurrency() { return currency; }
    public void setCurrency(String currency) { this.currency = currency; }
 
    public String getAccountNumber() { return accountNumber; }
    public void setAccountNumber(String accountNumber) { this.accountNumber = accountNumber; }
 
    public String getNickname() { return nickname; }
    public void setNickname(String nickname) { this.nickname = nickname; }
 
    public BigDecimal getInitialBalance() { return initialBalance; }
    public void setInitialBalance(BigDecimal initialBalance) { this.initialBalance = initialBalance; }
 
    public String getPurpose() { return purpose; }
    public void setPurpose(String purpose) { this.purpose = purpose; }
}
 
 