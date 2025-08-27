import styled from "styled-components";

export const PrimaryButton = styled.button`
    background-color: var(--color-component);
    color: #fff;
    font-size: 16px;
    padding: 12px 20px;
    width: 159px;
    min-height: 44px;
    border-raious: 2px;
    border: none;
    cursor: pointer;
    transition: 0.2s;

    &:hover{
        background-color: #9A5CD0;
    }

    &:active{
        background-color: #9A5CD0;
    }

    &:disabled{
        background-color: #6F6D78;
        color: #ECE9FD7D;
    }
`

export const SecondaryButton = styled.button` 
    background-color: #B744F714;
    color: #fff;
    font-size: 16px;
    padding: 12px 20px;
    width: 159px;
    min-height: 44px;
    border-raious: 2px;
    border: none;
    cursor: pointer;
    transition: 0.2s;
    opacity:0.8

    &:hover{
        background-color: #C150FF2E;
    }

    &:active{
        background-color: #B412F90A;
    }

    &:disabled{
        background-color: #EBEAF814;
        color: #ECE9FD7D;
    }
`