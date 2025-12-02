package com.curate.service;

import lombok.RequiredArgsConstructor;
import org.jsoup.Jsoup;
import org.jsoup.nodes.Document;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class UrlService {

    public String fetchHtml(String url) {
        try {
            return Jsoup.connect(url)
                    .userAgent("Mozilla/5.0")
                    .get()
                    .html();

        } catch (Exception e) {
            throw new RuntimeException("URL 크롤링 실패", e);
        }
    }

    public String extractMainText(String html) {
        Document doc = Jsoup.parse(html);

        return doc.select("article, main, body")
                .text()
                .replaceAll("\\s+", " ")
                .trim();
    }
}
