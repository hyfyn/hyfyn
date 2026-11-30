import { css } from "@emotion/react";
import styled from "@emotion/styled";

export const WordleBoard = styled.div(
  ({ theme }) => css`
    align-items: center;
    display: flex;
    flex-direction: column;
    margin: 0 auto;
    text-align: center;
    &.winner .row:not(.complete) div {
      background-color: gray;
    }
    .reset-button {
      background-color: ${theme.color.gold};
      border: none;
      border-radius: 5px;
      color: ${theme.color.black};
      cursor: pointer;
      font-size: 16px;
      margin-bottom: 20px;
      padding: ${theme.padding.base}px ${parseInt(theme.padding.base) * 2}px;
    }
  `
);

export const Row = styled.div(
  () => css`
    display: flex;
    gap: 5px;
    margin-bottom: 5px;
    &.inactive div {
      background: grey;
    }
    &.invalid div {
      border: 1px solid red;
    }
    div {
      align-items: center;
      border: 1px solid transparent;
      background: white;
      color: black;
      display: flex;
      height: 50px;
      justify-content: center;
      text-align: center;
      width: 50px;
      &.correct {
        background-color: green;
        color: white;
      }
      &.present {
        background-color: #ffcb00;
        color: white;
      }
      &.absent {
        background-color: grey;
      }
    }
  `
);

export const Keyboard = styled.section(
  ({ theme }) => css`
    margin: 20px auto;
    display: flex;
    flex-direction: column;
    align-items: center;
    .keys-row {
      display: flex;
      gap: 10px;
      margin-bottom: 10px;
      div {
        background-color: ${theme.color.white};
        border: 1px solid ${theme.color.lightGold};
        border-radius: 5px;
        color: ${theme.color.space};
        cursor: pointer;
        font-size: 16px;
        min-width: 20px;
        padding: ${theme.padding.base}px;
        text-align: center;

        &:hover {
          transform: scale(1.2);
        }
      }
    }
  `
);
