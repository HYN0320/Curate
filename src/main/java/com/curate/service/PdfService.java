package com.curate.service;

import com.curate.domain.file.PdfFile;
import com.curate.repository.PdfFileRepository;
import lombok.RequiredArgsConstructor;
import org.apache.pdfbox.pdmodel.PDDocument;
import org.apache.pdfbox.text.PDFTextStripper;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.File;
import java.io.FileOutputStream;
import java.io.IOException;

@Service
@RequiredArgsConstructor
public class PdfService {

    private final PdfFileRepository pdfFileRepository;

    @Value("${file.upload.pdf}")
    private String pdfUploadPath;

    // PDF 저장
    public PdfFile savePdf(MultipartFile multipartFile) {
        try {
            String path = pdfUploadPath + multipartFile.getOriginalFilename();
            File file = new File(path);

            // 폴더 없으면 생성
            file.getParentFile().mkdirs();

            // 파일 저장
            FileOutputStream fos = new FileOutputStream(file);
            fos.write(multipartFile.getBytes());
            fos.close();

            // DB 저장
            PdfFile pdf = PdfFile.builder()
                    .fileName(multipartFile.getOriginalFilename())
                    .filePath(path)
                    .build();

            return pdfFileRepository.save(pdf);

        } catch (IOException e) {
            throw new RuntimeException("PDF 저장 실패", e);
        }
    }

    // PDF → 텍스트 추출
    public String extractText(PdfFile pdf) {
        try {
            PDDocument document = PDDocument.load(new File(pdf.getFilePath()));
            PDFTextStripper stripper = new PDFTextStripper();
            String text = stripper.getText(document);
            document.close();
            return text;
        } catch (IOException e) {
            throw new RuntimeException("PDF 텍스트 추출 실패", e);
        }
    }
}
