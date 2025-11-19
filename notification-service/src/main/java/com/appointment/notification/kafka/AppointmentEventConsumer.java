package com.appointment.notification.kafka;

import com.appointment.notification.entity.Notification;
import com.appointment.notification.repository.NotificationRepository;
import com.appointment.notification.service.NotificationService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.kafka.annotation.KafkaListener;
import org.springframework.stereotype.Component;

@Slf4j
@Component
@RequiredArgsConstructor
public class AppointmentEventConsumer {
    
    private final NotificationService notificationService;
    
    @KafkaListener(topics = "appointment-created", groupId = "notification-group")
    public void consumeAppointmentCreated(AppointmentEvent event) {
        log.info("Received appointment created event: {}", event);
        
        String message = String.format(
            "Your appointment has been scheduled for %s",
            event.getAppointmentDateTime()
        );
        
        notificationService.sendNotification(event.getPatientId(), message, Notification.NotificationType.IN_APP);
        notificationService.sendNotification(event.getDoctorId(), 
            "New appointment scheduled", Notification.NotificationType.IN_APP);
    }
    
    @KafkaListener(topics = "appointment-status-changed", groupId = "notification-group")
    public void consumeAppointmentStatusChanged(AppointmentEvent event) {
        log.info("Received appointment status changed event: {}", event);
        
        String message = String.format(
            "Your appointment status has been changed to %s",
            event.getStatus()
        );
        
        notificationService.sendNotification(event.getPatientId(), message, Notification.NotificationType.IN_APP);
        notificationService.sendNotification(event.getDoctorId(), 
            "Appointment status updated: " + event.getStatus(), Notification.NotificationType.IN_APP);
    }
    
    @KafkaListener(topics = "appointment-cancelled", groupId = "notification-group")
    public void consumeAppointmentCancelled(AppointmentEvent event) {
        log.info("Received appointment cancelled event: {}", event);
        
        String message = "Your appointment has been cancelled";
        
        notificationService.sendNotification(event.getPatientId(), message, Notification.NotificationType.IN_APP);
        notificationService.sendNotification(event.getDoctorId(), 
            "Appointment cancelled", Notification.NotificationType.IN_APP);
    }
}

