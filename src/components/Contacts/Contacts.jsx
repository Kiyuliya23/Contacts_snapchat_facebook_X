
import React from "react";

import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import Divider from "@mui/material/Divider";
import { useState } from "react";

import snapchat from "../../assets/snapchat.svg";
import facebook  from "../../assets/facebook.svg";
import x_icon from "../../assets/x_icon.svg";

import styles from "./styles.module.css";


   const Contacts = () => {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [message, setMessage] = useState("");

    const [submittedData, setSubmittedData] = useState(null);

    const handleEmailChange = (event) => {
        setEmail(event.target.value);
    }

    const handleNameChange =(event) => {
        setName(event.target.value);
    }

    const handleMessageChange = (event) => {
        setMessage(event.target.value);
    }

    const handleSabmit = (event) => {
        event.preventDefault();

        setSubmittedData({
            email,
            name,
            message,
        });
        console.log(email,name,message);
        


    };

 return (
  <Box
    component="section"
    className={styles.contacts}
  >
      {/* ЗАГОЛОВОК */}
    <Typography
      variant="h4"
      className={styles.title}
    >
      Контакты
    </Typography>

    
    <Divider className={styles.divider} />

    {/* ОСНОВНОЙ БЛОК */}
    <Box className={styles.content}>

      {/* ЛЕВАЯ ЧАСТЬ */}
      <Box className={styles.left}>

        {/* КОНТАКТНАЯ ИНФОРМАЦИЯ */}
        <Box className={styles.contactsInfo}>
          <Typography className={styles.contactText}>
            8 800 000 00 00
          </Typography>

          <Typography className={styles.contactText}>
            email@example@email.com
          </Typography>
        </Box>

        {/* ФОРМА */}
        <Box
          component="form"
          className={styles.form}
          onSubmit={handleSabmit }
        >
          {/* EMAIL + ИМЯ */}
          <Box className={styles.fieldsRow}>

            <TextField
              label="Ваш email"
              variant="outlined"
              className={styles.input}
              value={email}
              onChange={handleEmailChange}
            />

            <TextField
              label="Ваше имя"
              variant="outlined"
              className={styles.input}
              value={name}
              onChange={handleNameChange}
            />

          </Box>

          {/* СООБЩЕНИЕ */}
          <TextField
            label="Введите сообщение"
            variant="outlined"
            multiline
            rows={5}
            className={styles.message}
            value={message}
            onChange={handleMessageChange}
          />

          {/* КНОПКА */}
          <Box className={styles.buttonWrapper}>
            <Button
              type="submit"
              variant="contained"
              disabled={!email || !name || !message}
              className={styles.submitButton}
            >
              Отправить
            </Button>
          </Box>
        </Box>

        {/* ВЫВОД ОТПРАВЛЕННЫХ ДАННЫХ */}
        {submittedData && (
          <Box>
            <Typography>
              Email: {submittedData.email}
            </Typography>

            <Typography>
              Имя: {submittedData.name}
            </Typography>

            <Typography>
              Сообщение: {submittedData.message}
            </Typography>
          </Box>
        )}

      </Box>

      {/* ПРАВАЯ ЧАСТЬ */}
      <Box className={styles.socials}>

        <Typography className={styles.socialTitle}>
          Найдите нас на:
        </Typography>

        <Box className={styles.socialLinks}>

          <a href="#">
            <img
              src={snapchat}
              alt="Snapchat"
              className={styles.socialIcon}
            />
          </a>

          <a href="#">
            <img
              src={facebook}
              alt="Facebook"
              className={styles.socialIcon}
            />
          </a>

          <a href="#">
            <img
              src={x_icon}
              alt="X"
              className={styles.socialIcon}
            />
          </a>

        </Box>
      </Box>

    </Box>
  </Box>
);
   }


export default Contacts;