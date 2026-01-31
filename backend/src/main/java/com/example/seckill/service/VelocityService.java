package com.example.seckill.service;

import org.apache.velocity.VelocityContext;
import org.apache.velocity.app.VelocityEngine;
import org.apache.velocity.runtime.RuntimeConstants;
import org.apache.velocity.runtime.resource.loader.ClasspathResourceLoader;
import org.springframework.stereotype.Service;

import javax.annotation.PostConstruct;
import java.io.StringWriter;
import java.util.Map;
import java.util.Properties;

@Service
public class VelocityService {
    private VelocityEngine velocityEngine;

    @PostConstruct
    public void init() {
        Properties props = new Properties();
        props.setProperty("input.encoding", "UTF-8");
        props.setProperty("output.encoding", "UTF-8");
        props.setProperty("resource.loader", "class");
        props.setProperty("class.resource.loader.class", ClasspathResourceLoader.class.getName());
        // Optional: disable logging for simplicity
        props.setProperty("runtime.log.logsystem.class", "org.apache.velocity.runtime.log.NullLogSystem");

        velocityEngine = new VelocityEngine(props);
        velocityEngine.init();
    }

    public String renderTemplate(String templateName, Map<String, Object> model) {
        try {
            VelocityContext context = new VelocityContext();
            if (model != null) {
                for (Map.Entry<String, Object> entry : model.entrySet()) {
                    context.put(entry.getKey(), entry.getValue());
                }
            }

            StringWriter writer = new StringWriter();
            String templatePath = "templates/" + templateName;
            velocityEngine.mergeTemplate(templatePath, "UTF-8", context, writer);
            return writer.toString();
        } catch (Exception e) {
            throw new RuntimeException("Failed to render velocity template: " + templateName, e);
        }
    }
}