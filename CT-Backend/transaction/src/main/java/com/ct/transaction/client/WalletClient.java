package com.ct.transaction.client;

import java.math.BigDecimal;

import java.util.Map;

import org.springframework.beans.factory.annotation.Value;

import org.springframework.http.*;

import org.springframework.security.core.context.SecurityContextHolder;

import org.springframework.stereotype.Component;

import org.springframework.web.client.RestTemplate;

@Component

public class WalletClient {

	private final RestTemplate restTemplate = new RestTemplate();

	@Value("${wallet.service.url}")

	private String walletServiceUrl;

	private HttpHeaders authHeaders() {

		HttpHeaders headers = new HttpHeaders();

		headers.setContentType(MediaType.APPLICATION_JSON);

		String token = (String) SecurityContextHolder

				.getContext()

				.getAuthentication()

				.getCredentials();

		headers.setBearerAuth(token);

		return headers;

	}

	public BigDecimal getWalletBalance(String accountNumber) {

		HttpEntity<Void> entity = new HttpEntity<>(authHeaders());

		ResponseEntity<Map> response = restTemplate.exchange(

				walletServiceUrl + "/account/" + accountNumber,

				HttpMethod.GET,

				entity,

				Map.class

		);

		return new BigDecimal(response.getBody().get("balance").toString());

	}

	public void debitWallet(String accountNumber, BigDecimal amount) {

		HttpEntity<Map<String, Object>> entity =

				new HttpEntity<>(

						Map.of(

								"accountNumber", accountNumber,

								"amount", amount

						),

						authHeaders()

				);

		restTemplate.exchange(

				walletServiceUrl + "/internal/debit",

				HttpMethod.POST,

				entity,

				Map.class

		);

	}

	public void creditWallet(String accountNumber, BigDecimal amount) {

		HttpEntity<Map<String, Object>> entity =

				new HttpEntity<>(

						Map.of(

								"accountNumber", accountNumber,

								"amount", amount

						),

						authHeaders()

				);

		restTemplate.exchange(

				walletServiceUrl + "/internal/credit",

				HttpMethod.POST,

				entity,

				Map.class

		);

	}

	public boolean isWalletActive(String accountNumber) {

		HttpEntity<Void> entity = new HttpEntity<>(authHeaders());

		ResponseEntity<Map> response = restTemplate.exchange(

				walletServiceUrl + "/internal/status/" + accountNumber,

				HttpMethod.GET,

				entity,

				Map.class

		);

		return "ACTIVE".equals(response.getBody().get("status"));

	}

	public boolean walletExists(String accountNumber) {

		try {

			restTemplate.getForObject(

					walletServiceUrl + "/internal/account/" + accountNumber,

					String.class);

			return true;

		} catch (Exception e) {

			return false;

		}

	}

}
