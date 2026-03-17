import { getVowelsCount } from "./getters";

const handleInput = (e, setText) => {
  setText(e.target.value);
};

const handleUCClick = (text, setText) => {
  setText(text.toUpperCase());
};

const handleLCClick = (text, setText) => {
  setText(text.toLowerCase());
};

const showNumOfVowels = (text, setVowelsCount) => {
  setVowelsCount(getVowelsCount(text));
};

const togglePreviewVisibility = (
  text,
  isPreviewVisible,
  setPreviewVisibility,
  setPreviewText,
) => {
  setPreviewVisibility(!isPreviewVisible);
  setPreviewText(text ? text : "Some sample text");
};

const handleCopyClick = (text, showAlert, setAlert) => {
  if (text) {
    navigator.clipboard.writeText(text);
    setAlert({ msg: "Copied to Clipboard" });
  } else {
    setAlert({ status: "danger", msg: "No Text to Copy" });
  }
  showAlert();
};

const handlePasteClick = async (text, setText, showAlert, setAlert) => {
  const clipboardText = await navigator.clipboard.readText();

  if (clipboardText) {
    setText(text + clipboardText);
    setAlert({ msg: "Text Pasted to Editor" });
  } else {
    setAlert({ status: "danger", msg: "No Text to Paste" });
  }
  showAlert();
};

const handleClearClick = (text, setText, showAlert, setAlert) => {
  if (text) {
    setText("");
    setAlert({ msg: "Text Cleared from Editor" });
  } else {
    setAlert({ status: "danger", msg: "No Text to Clear" });
  }
  showAlert();
};

export {
  handleInput,
  handleUCClick,
  handleLCClick,
  showNumOfVowels,
  togglePreviewVisibility,
  handleCopyClick,
  handlePasteClick,
  handleClearClick,
};
