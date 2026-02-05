package com.ct.transaction.security;
 
import io.jsonwebtoken.Claims;

import io.jsonwebtoken.Jwts;

import io.jsonwebtoken.SignatureAlgorithm;

import io.jsonwebtoken.security.Keys;

import org.springframework.security.core.userdetails.UserDetails;

import org.springframework.stereotype.Component;
 
import java.security.Key;

import java.util.Date;

import java.util.function.Function;
 
@Component

public class JwtUtil {
 
    private static final Key SECRET_KEY =

        Keys.hmacShaKeyFor(

            "THIS_IS_A_VERY_SECURE_SECRET_KEY_123456".getBytes()

        );
 
    private static final long EXPIRATION_TIME =

        1000 * 60 * 60 * 10; // 10 hours
 
    public String generateToken(String email) {

        return Jwts.builder()

                .setSubject(email)

                .setIssuedAt(new Date())

                .setExpiration(

                    new Date(System.currentTimeMillis() + EXPIRATION_TIME)

                )

                .signWith(SECRET_KEY, SignatureAlgorithm.HS256)

                .compact();

    }
 
    public String extractUsername(String token) {

        return extractClaim(token, Claims::getSubject);

    }
 
    public <T> T extractClaim(

            String token,

            Function<Claims, T> claimsResolver) {
 
        final Claims claims = extractAllClaims(token);

        return claimsResolver.apply(claims);

    }
 
    public boolean validateToken(

            String token,

            UserDetails userDetails) {
 
        final String email = extractUsername(token);

        return email.equals(userDetails.getUsername())
&& !isTokenExpired(token);

    }
 
    private Claims extractAllClaims(String token) {

        return Jwts.parserBuilder()

                .setSigningKey(SECRET_KEY)

                .build()

                .parseClaimsJws(token)

                .getBody();

    }
 
    private boolean isTokenExpired(String token) {

        return extractAllClaims(token)

                .getExpiration()

                .before(new Date());

    }

}
 
 
 