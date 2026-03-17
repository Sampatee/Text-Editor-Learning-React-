import { Fragment, useState } from "react";

import Button from "./Button";
import InfoDiv from "./InfoDiv";
import PreviewContainer from "./PreviewContainer";
import AlertBox from "./AlertBox";

import * as getter from "../helperFunctions/getters";
import * as handler from "../helperFunctions/handlers";

let timer;

export default function TextEditor() {
  const [text, setText] = useState("");
  const [isPreviewVisible, setPreviewVisibility] = useState(false);
  const [previewText, setPreviewText] = useState("");
  const [vowelsCount, setVowelsCount] = useState(0);
  const [isAlertShowing, setIsAlertShowing] = useState(false);
  const [alert, setAlert] = useState({});

  const previewClass = getter.getPreviewClass(isPreviewVisible);
  const previewBtnText = getter.getPreviewBtntext(isPreviewVisible);
  const words = getter.getWordsCount(text);
  const chars = getter.getCharsCount(text);

  const infoStats = [
    { key: 1, label: "Words", value: words },
    { key: 2, label: "Chars", value: chars },
    { key: 3, label: "Vowels", value: vowelsCount },
  ];

  const showAlert = () => {
    setIsAlertShowing(true);
    clearTimeout(timer);
    timer = setTimeout(() => {
      setIsAlertShowing(false);
    }, 1500);
  };

  return (
    <Fragment>
      <h1>Text Editor App</h1>
      <div className="editor">
        <textarea
          className="display"
          id="display"
          onInput={(e) => handler.handleInput(e, setText)}
          value={text}
          placeholder="Enter some text..."
        ></textarea>
        <div className="controls">
          <Button
            onClick={() => handler.handleUCClick(text, setText)}
            btnText="A"
          />
          <Button
            onClick={() => handler.handleLCClick(text, setText)}
            btnText="a"
          />
          <Button
            onClick={() => handler.showNumOfVowels(text, setVowelsCount)}
            btnText="V"
          />
          <Button
            onClick={() =>
              handler.togglePreviewVisibility(
                text,
                isPreviewVisible,
                setPreviewVisibility,
                setPreviewText,
              )
            }
            btnText={previewBtnText}
            className="btn-flexible"
          />
          <div className="align-self-end">
            <Button
              onClick={() => handler.handleCopyClick(text, showAlert, setAlert)}
              btnText="Copy"
              className="btn-flexible"
            />
            <Button
              onClick={() =>
                handler.handlePasteClick(text, setText, showAlert, setAlert)
              }
              btnText="Paste"
              className="btn-flexible"
            />
            <Button
              onClick={() =>
                handler.handleClearClick(text, setText, showAlert, setAlert)
              }
              btnText="Clear"
              className="btn-flexible"
            />
          </div>
        </div>
        <InfoDiv className="info" stats={infoStats} />
      </div>
      <PreviewContainer
        containerClass={previewClass}
        previewText={previewText}
      />
      <AlertBox status={isAlertShowing ? `showing ${alert.status || ""}` : ""}>
        <p>{alert.msg}</p>
      </AlertBox>
    </Fragment>
  );
}
