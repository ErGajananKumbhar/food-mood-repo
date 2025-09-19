package com.example.foodmoodbackend.foodmood.aop;

import org.aspectj.lang.ProceedingJoinPoint;
import org.aspectj.lang.annotation.Around;
import org.aspectj.lang.annotation.Aspect;
import org.aspectj.lang.annotation.Pointcut;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Component;

import java.util.Arrays;

@Aspect
@Component
public class LoggingAspect {

    private static final Logger logger = LoggerFactory.getLogger(LoggingAspect.class);
    // Apply to controller, service, repository packages
    @Pointcut("execution(* com.example.shopbackend.shopcart..controller..*(..)) || execution(* com.example.shopbackend.shopcart..service..*(..)) || execution(* com.example.shopbackend.shopcart..repository..*(..))")
    public void applicationPackagePointcut() {}

    @Around("applicationPackagePointcut()")
    public Object logAround(ProceedingJoinPoint joinPoint) throws Throwable {

        String className = joinPoint.getSignature().getDeclaringTypeName();
        String methodName = joinPoint.getSignature().getName();
        Object[] methodArgs = joinPoint.getArgs();

        logger.info("🔷🔷🔷🔷🔷🔷 CLASS STARTED: {}", className);
        logger.info("➡️➡️➡️➡️➡️➡️ METHOD STARTED: {}.{}() with args = {}", className, methodName, Arrays.toString(methodArgs));

        Object result = null;
        try {
            result = joinPoint.proceed();
            logger.info("✅✅✅✅✅✅✅ METHOD ENDED: {}.{}() with result = {}", className, methodName, result);
        } catch (Throwable ex) {
            logger.error("❌❌❌❌❌❌❌ EXCEPTION in {}.{}() with cause = {}", className, methodName,
                    ex.getCause() != null ? ex.getCause() : "NULL", ex);
            throw ex;
        } finally {
            logger.info("🔶 CLASS ENDED: {}", className);
        }

        return result;
    }
}
