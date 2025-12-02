package com.curate.domain.file;

import com.curate.domain.BaseEntity;
import com.curate.domain.user.User;
import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "pdf_file")
@Getter @Setter
@NoArgsConstructor @AllArgsConstructor @Builder
public class PdfFile extends BaseEntity {

    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long pdfId;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id")
    private User user;

    private String fileName;

    private String filePath;

    @Column(columnDefinition = "LONGTEXT")
    private String extractedText;
}
