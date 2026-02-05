package com.ct.beneficiaries.dto;


public class BeneficiaryDto {

    private String name;
    private String bankAccountNo;
    private String bankCode;
    private String currencyCode;
    private String country;

    public String getName() { return name; }
    public void setName(String name) { this.name = name; }

    public String getBankAccountNo() { return bankAccountNo; }
    public void setBankAccountNo(String bankAccountNo) { this.bankAccountNo = bankAccountNo; }

    public String getBankCode() { return bankCode; }
    public void setBankCode(String bankCode) { this.bankCode = bankCode; }

    public String getCurrencyCode() { return currencyCode; }
    public void setCurrencyCode(String currencyCode) { this.currencyCode = currencyCode; }

    public String getCountry() { return country; }
    public void setCountry(String country) { this.country = country; }
}

