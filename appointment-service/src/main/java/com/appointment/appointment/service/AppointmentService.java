package com.appointment.appointment.service;

import com.appointment.appointment.dto.AppointmentDto;
import com.appointment.appointment.entity.Appointment;
import com.appointment.appointment.exception.ResourceNotFoundException;
import com.appointment.appointment.exception.ConflictException;
import com.appointment.appointment.repository.AppointmentRepository;
import com.appointment.appointment.kafka.AppointmentEventProducer;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class AppointmentService {
    
    private final AppointmentRepository appointmentRepository;
    private final AppointmentEventProducer eventProducer;
    
    @Transactional
    public AppointmentDto createAppointment(AppointmentDto appointmentDto) {
        // Check for conflicts
        List<Appointment> conflicts = appointmentRepository.findByDoctorIdAndAppointmentDateTimeBetween(
                appointmentDto.getDoctorId(),
                appointmentDto.getAppointmentDateTime(),
                appointmentDto.getEndDateTime()
        );
        
        if (!conflicts.isEmpty()) {
            throw new ConflictException("Doctor has a conflicting appointment at this time");
        }
        
        Appointment appointment = new Appointment();
        appointment.setPatientId(appointmentDto.getPatientId());
        appointment.setDoctorId(appointmentDto.getDoctorId());
        appointment.setAppointmentDateTime(appointmentDto.getAppointmentDateTime());
        appointment.setEndDateTime(appointmentDto.getEndDateTime());
        appointment.setReason(appointmentDto.getReason());
        appointment.setStatus(Appointment.AppointmentStatus.SCHEDULED);
        appointment.setNotes(appointmentDto.getNotes());
        
        Appointment savedAppointment = appointmentRepository.save(appointment);
        
        // Send event to Kafka
        eventProducer.sendAppointmentCreatedEvent(savedAppointment);
        
        return mapToDto(savedAppointment);
    }
    
    @Transactional(readOnly = true)
    public AppointmentDto getAppointmentById(Long id) {
        Appointment appointment = appointmentRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Appointment not found"));
        return mapToDto(appointment);
    }
    
    @Transactional(readOnly = true)
    public List<AppointmentDto> getAppointmentsByPatient(Long patientId) {
        return appointmentRepository.findByPatientId(patientId).stream()
                .map(this::mapToDto)
                .collect(Collectors.toList());
    }
    
    @Transactional(readOnly = true)
    public List<AppointmentDto> getAppointmentsByDoctor(Long doctorId) {
        return appointmentRepository.findByDoctorId(doctorId).stream()
                .map(this::mapToDto)
                .collect(Collectors.toList());
    }
    
    @Transactional(readOnly = true)
    public List<AppointmentDto> getAppointmentsByStatus(Appointment.AppointmentStatus status) {
        return appointmentRepository.findByStatus(status).stream()
                .map(this::mapToDto)
                .collect(Collectors.toList());
    }
    
    @Transactional
    public AppointmentDto updateAppointment(Long id, AppointmentDto appointmentDto) {
        Appointment appointment = appointmentRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Appointment not found"));
        
        if (appointmentDto.getAppointmentDateTime() != null) {
            appointment.setAppointmentDateTime(appointmentDto.getAppointmentDateTime());
        }
        if (appointmentDto.getEndDateTime() != null) {
            appointment.setEndDateTime(appointmentDto.getEndDateTime());
        }
        if (appointmentDto.getReason() != null) {
            appointment.setReason(appointmentDto.getReason());
        }
        if (appointmentDto.getStatus() != null) {
            appointment.setStatus(appointmentDto.getStatus());
            eventProducer.sendAppointmentStatusChangedEvent(appointment);
        }
        if (appointmentDto.getNotes() != null) {
            appointment.setNotes(appointmentDto.getNotes());
        }
        
        Appointment updatedAppointment = appointmentRepository.save(appointment);
        return mapToDto(updatedAppointment);
    }
    
    @Transactional
    public void cancelAppointment(Long id) {
        Appointment appointment = appointmentRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Appointment not found"));
        
        appointment.setStatus(Appointment.AppointmentStatus.CANCELLED);
        appointmentRepository.save(appointment);
        
        eventProducer.sendAppointmentCancelledEvent(appointment);
    }
    
    @Transactional
    public void deleteAppointment(Long id) {
        if (!appointmentRepository.existsById(id)) {
            throw new ResourceNotFoundException("Appointment not found");
        }
        appointmentRepository.deleteById(id);
    }
    
    private AppointmentDto mapToDto(Appointment appointment) {
        AppointmentDto dto = new AppointmentDto();
        dto.setId(appointment.getId());
        dto.setPatientId(appointment.getPatientId());
        dto.setDoctorId(appointment.getDoctorId());
        dto.setAppointmentDateTime(appointment.getAppointmentDateTime());
        dto.setEndDateTime(appointment.getEndDateTime());
        dto.setReason(appointment.getReason());
        dto.setStatus(appointment.getStatus());
        dto.setNotes(appointment.getNotes());
        dto.setCreatedAt(appointment.getCreatedAt());
        dto.setUpdatedAt(appointment.getUpdatedAt());
        return dto;
    }
}

