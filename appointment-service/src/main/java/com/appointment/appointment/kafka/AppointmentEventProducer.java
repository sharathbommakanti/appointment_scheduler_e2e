package com.appointment.appointment.kafka;

import com.appointment.appointment.entity.Appointment;
import lombok.RequiredArgsConstructor;
import org.springframework.kafka.core.KafkaTemplate;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class AppointmentEventProducer {
    
    private final KafkaTemplate<String, Object> kafkaTemplate;
    
    private static final String APPOINTMENT_CREATED_TOPIC = "appointment-created";
    private static final String APPOINTMENT_UPDATED_TOPIC = "appointment-updated";
    private static final String APPOINTMENT_CANCELLED_TOPIC = "appointment-cancelled";
    private static final String APPOINTMENT_STATUS_CHANGED_TOPIC = "appointment-status-changed";
    
    public void sendAppointmentCreatedEvent(Appointment appointment) {
        AppointmentEvent event = new AppointmentEvent();
        event.setAppointmentId(appointment.getId());
        event.setPatientId(appointment.getPatientId());
        event.setDoctorId(appointment.getDoctorId());
        event.setAppointmentDateTime(appointment.getAppointmentDateTime());
        event.setStatus(appointment.getStatus().name());
        event.setEventType("APPOINTMENT_CREATED");
        
        kafkaTemplate.send(APPOINTMENT_CREATED_TOPIC, event);
    }
    
    public void sendAppointmentStatusChangedEvent(Appointment appointment) {
        AppointmentEvent event = new AppointmentEvent();
        event.setAppointmentId(appointment.getId());
        event.setPatientId(appointment.getPatientId());
        event.setDoctorId(appointment.getDoctorId());
        event.setAppointmentDateTime(appointment.getAppointmentDateTime());
        event.setStatus(appointment.getStatus().name());
        event.setEventType("APPOINTMENT_STATUS_CHANGED");
        
        kafkaTemplate.send(APPOINTMENT_STATUS_CHANGED_TOPIC, event);
    }
    
    public void sendAppointmentCancelledEvent(Appointment appointment) {
        AppointmentEvent event = new AppointmentEvent();
        event.setAppointmentId(appointment.getId());
        event.setPatientId(appointment.getPatientId());
        event.setDoctorId(appointment.getDoctorId());
        event.setAppointmentDateTime(appointment.getAppointmentDateTime());
        event.setStatus("CANCELLED");
        event.setEventType("APPOINTMENT_CANCELLED");
        
        kafkaTemplate.send(APPOINTMENT_CANCELLED_TOPIC, event);
    }
}

