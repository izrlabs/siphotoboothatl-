(function(){
'use strict';
var DATA=[["Wedding", "wedding", "003 1WeE2YY8g35NrJB-LLVFX4ag8z9d_9OAr;007-1 1N0b8mkt6mwkjunQ8W0zbLF2JtIOBC_P4;007 1Xu70k42j6va1erNKiOnuVDqwiNcQ9raV;016-1 1OR-ZeYW5f0e-yoE5lCyeQpYfnr8kGgiZ;016 1p1fecp0WVTxmcZVEXIgxkxG8Nik-KmKl;093-1 1rJQ9KPy15tLIiRhA5jDadyV35Rkgbpz1;093 1hfpTSrIuSWzFE7RAgQcaEriAkDSM6zJl;110-1 1aLkLlX7nyHdqeRpK4p84F9bdBcApHZoW;110 1biNRb4HpF0Eda5M40YLZQ0aiNX9NjEYs;111 12An-gsjyx2Ga51Fqx2pnUlcel39ZQ6Dl;118-1 1neh6JHYoWZTw2NyV_8RZzQ50yQlnBYAO;118 17mcRDMvvy_6XY0LpqsekFH-txTBB0mxq;119-1 1vAreFySRdCxA8iJZbTWxS5G5Qmf9d0z4;119 1jmpWN-uye9vdxQZ8oRk8kidjA0VMDJTR;120-1 1p2UIeBoVsYF6eSbcUgJl15rIdJv9ft9_;120 1fFbEGTIWcyctv4IH6fyY1Q43DEJ9nenP;122-1 18plrRFDKGSJBikOD7uyl1ZN9g-yD_L8R;122 1kiznfO9E8_dqpoYiSTL7KzpWYM-7BtJX;125-1 1yPfRQDzITt7O6BjPmF63ABm7s_wTEq0P;125 1r1wWVAU2tZ7Ab0HIA_37xHfsqrm7HmIk;134 1AyYxy0HSLDzqD8APMRkxdcQsJEyLw_XS;135-1 1pFEJ_K9JRXYAvmiBgSXAraUFg-CsGAqp;135 1PqFyKUJULIJkDfp-w1uolDG6AHRgIyAO;139 1Ah3HBIudi3qMCq8G3LCb00x2UfLC9qvz;140-1 1oWtn7oFX9rj_XXUIbvps6rLIbPhW-doh;140 1lhnldP7rlyqPkfr3I8bApl36W1Rft6OK;149-1 1m1NkmQoHdYX2ROv_N81GiGKAZ-0minHQ;149-2 1fFoVfV6rUF329v9lKAK4UT45d_VvYWM2;153 1N1pt6O0XZz1y_6d9oPH7xpVAnRm46sMd;171-1 1d83hEZXYaY7A4bVD8wZumAmuj04B5Z0N;171 17u4a1IXWVpXPww1d3_qPigmw_XpGZkWd;172 15gOM0dWqbkrlJ3USlvb3GW1edfg9gewo;172-1 1JHvAWEKFIzHGrZwRg6OZSZmdlQmmWuLw;173-1 1ZmQFrWutaB7RokY9WWw156M0yR6t4MjC;173 1_NL2VH5vIT86kaXJtP5o5CHZhYvfh9wH;174-1 1bwIJ1ZKlUreMU8tgVCewJGA49nEPvNPe;174 1z_ZA6qE_HHx8nhIJhy442tV-wN0YRVAW;175-1 1EnX6-GH5_WSvCBTYcXedd2vDuxq4Mz9u;175 1PNE3JzGomdI_uFKVEnENZND_uaGhL0a7;176 11QhP6Qd6FFhMxnf6VmoDmoy9PXpS6Ykv;176-1 1H0XHSxd_bdHYBhb-GvZACBlYsehDbhKZ;177 1gfnEkj8uhu5zAo3WoukQOxTM1ZFVbTTq;177-1 1TrG08AO0H7_cM2xws5e6qC5DNHOaAB4L;179 1R_RKFxFSMv3x7aF1YISH7tEYUp5YFLno;179-1 1RGEDh1e_bWW5k5T3MIiPedcESiU2WVLm;180 14Af8-puDDTOW1Br_BMj-QrpqdADO3DjI;180-1 1AItsdChev5JdqZKBFO86uAGyBKWRJnZq;183-1 15gXHTkzqVAHMWjzjCPu3caaQevbph7YY;183 1WuuQgGblKxCXTJvNY4ZuETUNaCV1iWM7;250-1 1QjZk75MM5lI2a1vffWjSTpK_AcoHkK2C;250 1YDXXq9iKqwjxDqevZwER7KANmstYPvvO;252-1 1quL1F9bWUYKVlqktVnY4NkcyjVeSI2AI;252 1iQNpg4N-GxnKwbfJkfROH5UeJmrw3gKK;253-1 1CDbRRutE3RqaVibIEp-BcWGG8ovxAbuq;253 14lJh24VZ75IfCsU-XexGD_T-xFlKHTCt;254-1 1kl4bypEbOMzJHO-Tv8S0Dbn8_Vi6OEZr;254 1phmuQoPuGRRzmtheP8NJjcMRDb_AVQC2;259-1 105Wsok1H31d14jvKQUQogRG8q0LxnKsR;259 1vQShKa8qj1LIMrb96v-5qm6eNxgbuTaX;260-1 1zNHDzBAWdsDLjGKW9aQkYzFajxnVBy00;260 1zhQMH1ua_ZxTOdiwwe-wD6r107xYVR_8;261-1 15YUiptdbb_PLhgc_7qQ5HqggvJ7sq2qQ;261 1TLP9f_qNc4hsNrLy_CsmyXcAlf_9U1OX;262-1 1yx_oOJAesHRjWNvorXYbvLf88MCiKgE9;262 1LQkzCe3mGM_w6fzNZvPcCX5XmfrSnrDS;264-1 19M4ELdmrPE6sHDmJuK3ugNJbrkYM2eBh;264 1pKx1CsDyKh7QarBaZBIsy8S6LyysrJoI;269-1 1iy7X3M863w02HLrwmoqTAxQcs4HRLa2E;269 1akDfBcR8EI6uxFR2dER76aGwHWqNgvQy;270-1 1zK9iHwzhM3bcaXguuOKaoqRR8NokA95i;270 1VL_X31XE2W3Ssp9T3T6Fc4Ta8OJXiQZB;273-1 1I_SYMVrHEj9l-G9tJRBCB1dpF6KoGZB5;273 199a5xvpblVeRToQQwzEZPLaerlxLv2Me;274 1v1i4PO8U0-_BmpnpbCXtwrKThiseQVNB;275-1 1rfbDYYmVjuknfJgGNy1gZsgO0LWwUmH7;275 1YfFLsCD9CKEbVZbwjmqBOIO1NSEvdTA-;279 1iz9Y4xtYdFvfC3oDCzLbpW34ounVtpml;281-1 11Zly2j3jxd8Ebcg58qUOZ21mRibmkoYE;281 1qLA-9x1DocxrTeFpDIwdiuuGUPdYs3Tm;286-1 1dPxhy3ZkwSORC6oFyuUgEIe-PFuSfKTd;286 1DCPMSk-0GsNEaYI5eFp8IE0q9AUTvjja;287-1 1hdu56cQRHsXX4gMQ4auuSnhiY-6NY1aS;287 1jSLHBHhYg0c9IEvVyXfeLwEMFztg6mPP;316-1 1QOTZ-jt51Mn2Qqrhx1XtjNVYNtYLWLDL;316 1rN8UjE-kN7bOQMb-4EaCVn0rgKT5Oqiy;331-1 1sBCHwj04FPBo5RxmV5SbffiOMHsesSvr;331 19M1lOGU3y1JEj-eJvSED88P9KOKRG_tC;333-1 1KbHWW5b4Eq31IWXlb4XFK-t5JHJBW99y;333 1rW2GWKjyUJawF8WLqk-lCWPGL-QYKYuQ;338-1 13lUMq18nAsI0U4PXG9vZxRAkJQ7c1S8f;338 1gSm1TKRIwpRB40_bxCVb-skVyD2lmgB2;339-1 1e5FiiPiCvdcoGKIK8J7dMULKCfWKrcol;339 18d46Z8-YAvWvJy0yCIHZPBMjZo-m6V6W;340-1 1Yuyuv_E7gC3EQctKXblStsYL_rpW6MPU;340 1K32vNu2iZx8z0kEw30UfZAwuqGtbpf69;352-1 1KQMk5Ap1ZBF7hsoN3XfiUl74h3tiUg-K;352 1e_IyTeExxhnvO_o56JCke6zbCwJhLlfx;353-1 1Tk1BToIhQLxefSQM3WpBKtwFHqx_--VV;353 1NAkU6TieK3asRUEMMaXdHSuYCOhjUXyh;359 1mMIKS3QKmeFDhOeBwDVtfG-nQyjCLR_S;360-1 1ZSeL_FuXca_aZIcOUkm0ysnYX45ia5bY;360 1J3TbS9Yj8u59RUrU17KPCqpvz2eQ9xiE;361-1 1YChar1ST8HlVGPNSEe1w5SLy-IzwBcih;361 1rLfj_NWjmhQ0cl-hXLpivW0Bn6jcE31W;362 1SZU9uej4oV2VTC4DhuJSs2MtwpnN4kXX;365 1KhoZ1JXpo9X9XZYrGJ_keHfCtJM2rR8C;366-1 1a_AGDW0ZtDXA5BGKIgySEcSCIJflLlzO;366 1LPXeYSjSeYQPpfsF3qbCG4jD0r8t_yaC;377 16rWCrjAqqHZpSLgCWHeAJQ_iWj-kcWbo;378-1 1TbG2HUXDhjD4itq2J2jCuUkuJ_WVX5KB;378 1AYvKP5YxWR4lKYANHbjm8bodXnqt2wcl;380-1 1k21W57pHRbYON6Jdp-DZSfVplU3wfDDo;380 1o-Ckuh3NzOV2mw7b2-WuJ0pd56MFmiYt;381 18T7l21N0xQ7n_gqXrnJz4T5TDWGwRjf2;382 1KYlikMGev1VsMRciuCVqMDz8pqs_3QI4;385 1piz9ItNqicSo5MlLTep6A8HxwXXdMeKc;387-1 1yDmE2owhA1ShUE3lrGmBjqtnSowKhj6c;387 1FQqCmJPZ_Bc3iScRZOMW4mdNeXvifiFn;391 1RZddbMdI2kh1bzKecfYGc_8uoxvRFvfS;393 1E64uYNHdHdytLryQ-ikpAi2kjlmmPH7N;394 1SZGqR4zxZQicdsgUxHTgHtkkRROta970;396-1 1gUqQDhI4am7a-jgn5rPxPuWWXRbJSX-3;396 1afsmfPaMzoQ8dVwhIBuKsabzCT5FKyTU;397 1ZJCUdeZ7F9bE2cDZcJPbCCfkzdquHnUF;398-1 1f_rI9IyYr3dN_zsqoi2C2PyC6YJ9JTDv;398 1aA_comnMhcA6R9NowLHn99rrAU6wv4HX;408-1 1Ssz3SDSrC0gW_Sez7dVuUyNx3Y-x7KK6;408 1oYqa3Iwq_Dlts_XfsbR_54H0z2RS1CRg;410-1 1HJ3xFh0rPQpRlDja0ncTY9KSRb51Q_TY;410 1_IiR2K99BC7jFpjWCsj0yC4s0f7hbw3F;436-1 1g6NBgFDsJA4sEUD-g0B1CTYYuc8_TT8r;436 1n-fKJyScukSuocKaSRNo3M0Lm8WUDTP3;442-1 1fznoULrQ2LFMVCbpGF1Uu4slxPc6YqYH;442 1uAE3g7pv2ifUPpCB4rVOM3Thg6e8ziV-;481-1 1xkb8AotdPqdY_pSjxYgFH2j_NSimbUMf;481 16ieqfh-bFsm6W_ZAZ3H2DL08G1ddaPwi;494-1 19kIWg6j5t9_My3hTIb4XJDCk3B-EAAnx;494 1VQBjG8IX1b-Z9EGUzEfoCrUXRhHe2QYk;97-1 1jKomfOArS_CsBZB_hJzm2uEV7eB6KPGB;97 1e3NUEb3aq2TRoiJsy5niCGevsEzF__0W;106-1 11Ha3emT9Mp-LkS1MFdPDSxsVRxDSPh9T;017 1F33hv_TvbwhDwcuxPPo_c8gZx-1SVdN7;251 1n9acmonabS8TNZxgY_O6gTk7b9GDajCy;390 1VAcInniLcPjSRhLRVehKxnoc3FFQHclA;392 1Bqpq-TZQReAT_TRXyv03bsGsx9tOG32r;272 1yvPRejpDJzyRGhHIA5AC2S1jEIJjCH8L"], ["Corporate", "corporate", "399 1j9K2RR3SLi_dvkgbEnSsXSdTrrAO2F0g;413 1szWq41tE9uw7enAnbWBSDAEosl9zq6_v;431-1 1JWLf__07XOko69kywqNdsTNq3TPObhPe;431 1JaEvNfk0C6d6z6QcLawPkiFGrTcFZW4j;475-1 1XX-DesQEHMR_TlI8hbcV3QYtOnSS4n_q;475 1WNMoXrWgpklmIRQUXs8xDGvLw9KY6GNv;486-1 1tFOKcmGYbelF4rWxj-iC9AydIZCIUU9q;486 1yJDQqOj2ohe9Zuv04XBGJUiW5w-WJ0RA;491-1 1Du0XzpN_o09a6QaMZEs8gwbXLzzneOcN;491 1l5nF7ZltN7fxb8sS87F1dgRTxYs0k6Tu;499-1 1Nh_gx4XfXSz-tYlrKVJaEZdfiZF2rrP4;499 1SaWBrQ_ZW366fLZ5q3dx1W_ve-BCwrc-;811 svg:811;811-1 svg:811-1;812 svg:812;812-1 svg:812-1;813 svg:813;813-1 svg:813-1;814 svg:814;814-1 svg:814-1;815 svg:815;815-1 svg:815-1;816 svg:816;816-1 svg:816-1;817 svg:817;817-1 svg:817-1;818 svg:818;818-1 svg:818-1;819 svg:819;819-1 svg:819-1;820 svg:820;820-1 svg:820-1;821 svg:821;821-1 svg:821-1;822 svg:822;822-1 svg:822-1;758 svg:758;758-1 svg:758-1;759 svg:759;759-1 svg:759-1;760 svg:760;760-1 svg:760-1;761 svg:761;761-1 svg:761-1;762 svg:762;762-1 svg:762-1;763 svg:763;763-1 svg:763-1;395 1HQdk0VMKVN1qdhRVx_B9aXpEl6TVBp12"], ["Western", "western", "178-1 1_yBh1QIR4Vgqi2pNKUCc3dostP9xuuZI;178 1HP9NQUALMbF-y3Ynbbf-1Sh0Eo-pwWQj;212 1UpCcYenoq1NHFNCAq4J2GKuMdXS7e4__;218-2 1yMoRUJ4Zal_LMneIRJTeKpa3GNFw0CMM;218 1io5rgdZe3CHNtMxk86GgaMWm6aBDDJbR;229 1OnoPUrOYaSLPaxuTqfuV_Si6fRqufYi3;230 1PvYfsT9WElEYe3IVuzMNQ1PzEyaYEDlr;463 1Hr5MsU1ZzaL5Pih00vF2lr5uZQlJ8xvT;474 1Od2F7yhh3WyLYpcFp5QxIXBGfjpA2jLt;476 1iP1p4TWgS5wzZr7OPk83sNVFedPFw6fW;59-1 10Km0V-50GrYYVgLoMSt3tMShnWdPqFqT;59 1wMmv71htI2eYW6Xv6c1Qp6doFQh7XzY7;60-1 1JDy2g6sgXpEo-FLHSCfSwJWx694ZvYJl;60 1oEryHKW_NV0rit4yC9T5xebdcRtjhyxP;784 svg:784;784-1 svg:784-1;785 svg:785;785-1 svg:785-1;786 svg:786;786-1 svg:786-1;787 svg:787;787-1 svg:787-1;788 svg:788;788-1 svg:788-1"], ["Christmas & Holidays", "christmas", "009 1CH8EqBITMTgv37jn1ang-TYrj0kNe-He;127-1 1d9X34zEhbVex65JwHl4VWZgw7rR-zDGs;127 1TOMXYFUw0SU3-shxwq4UyVshEundg6IT;128-1 1j-XtAASIULsAF1-l5daUU3Q7QssC-1OS;128 1A9adgZ4yBdNnygJIMD8S2CwGsRT1HeJm;148-1 1ZmPOTjII4syUA6i_QjrY_qu67hf27Dqk;148 1WoYhGV9aty9UOAFiZvW7hzAkDkdOws1Y;150-1 1Mx9sgI1OFioscUAZfOZpwfTfCDfAnS3c;150 1Dz3OpTVSMKotrIhkPGco-DGpeYex88g4;151-1 1s-hBpjNdPZ5H1vxUD7W2D1yveK_YXlYH;151 1gPtDjp1TXUgU43jsel5l0FiRImwHXWMa;165 1sPSfZVx6HUfwJxApJvbyLZF2yJ6nZCwE;166-1 1vWLIOYxMhTe5OT2_mA6fYT86aCCsdhpc;166 1ZkqGS29i5Fj8pwcwyVL1maQU0Lru7Rla;23-1 1RhKVnC0w4rUOdNyCvwZ8U8_iYXWRNuj_;23 1DuL1XVVrg5SlgZGC7WvDQOfGWT-yuoz8;27-1 1GuD5fDJwPbbpL8v65c4b3muYbeCsTXyZ;27 1ovAdMJArl8A3nLfH_ouXuoobSUbbzGyA;28-1 1SRloJ4PyH7GIXUlm3GwGR1A29kUxzRB0;28-11 1ob-AZtjBgEsEczrNjpWGHwym4JjTnD39;28-2 1_AO1nOrfW1U6oXlpe89XMaXiABSHDTph;28-22 1mq9FiAtjpxtVJTsvCgQlmx1koV9W9oXw;32-1 1OIH3q8wAzoUrxTFRqQlYNarLJc6GwH1T;32 1UuzwLF-zHbn42i-lerIyz3MxUpvlvFPX;330-1 1LwcTUNWu2UHqhYi08rYYcgPgH00Rup--;330 1ufJhLSViRmgnJ603qRjabRrVLrfrVNoA;332-1 13y-9M40TS8TFSrO1t3ZM5UayqzOiRaDj;332 16B6vkuzV1zNbiXfWRNG42a1tu0jSsVeX;336-1 1-Et-Ulv9KxlhcvRMlmrKxGOGfyuELx67;336 17xECwpjzA3R6ajFW8hx8HIohTUFNhL_i;337-1 1CO_EKArZLk-MIWioFd5Lc9N1QFLeYni4;337 1ayR3XME9aJ2gofpUw7_Vy2Bq_JsfKR6j;354-1 1LGdhWOzxTXztytd9cqlIiIW7-O3Of5NB;354 1A7Bgktuhc6wUaRg0dUhysTb2_j58p8L_;355-1 1f0ZyciPxDMDBbWWfStCk0y4bezxUTsms;355 1M51Ct8h9aLAs2gxzFLyNWAhExA5kjA-g;411-1 1lQo1RcIMDMacdMl-lOyzNHIZkMWscn2s;411 1MA07h5jaNJ82nJ8vN31Ng2xiphv7Asrx;415-1 1lkRBOfzkp-Gaa_b6mTPfnnatwSmBLY_O;415 1MgJDVnabF30vdHMtgzuCNc_9-lGGZak0;424-1 1nEXu-u0yQPvypHEEV-YXohQMxmyiU0Wd;424 1axZE008jrzwt-dgxUiBcDblf0JiEszWT;437-1 1glY7L53Vevow6uElUxsDaC6IQYp-LwbM;437 1HzRNqKxpdbTY4Ew3_Cca2Fp4aZiM0WBx;438-1 1ZpHJVz3Iu9nqCItgOHAWFYcue68K9AOF;438 17Puc4C0-6uvyO9gtCY0QYcrJ_8naLR0c;67-1 1OJz3aHXL99t26EbQOxW56o9Lv3GvcaSm;67 1sNheXF4gI1VxfJ9VHZcLXJaIxTrvf9Tq;79-1 1TzaaGUpsvMPyYCrwBF_q0PRsqePklzuZ;79 1QKg00YrMy4P8WhN30rQ-1d6AIq4l3fVM;80-1 1gMtbKjLTQcekREtCI1iuiEGgIrWpFxmQ;80 1VxrOWWkr-mVzengb9kMQpZ1QaBq3AZFn;418 1ZkOkQxPG9T-xv-dv7BJ9fU7z2DypifAp;328 1nhgl1GdVgEqkeD2u1828ZI5MnTUIwMMN;583 1qWR5hiGBwdLOAD_SmC5kXYUiZ3gFA-1u"], ["Graduation", "graduation", "15-1 1xz5ZMkSXh0HER9yR9jd4asph0BO2oj97;15 1TF27r-lE549R_w-qcLJDSZRWt0CWBsq5;255 1ZeZW3pK4UnZu3FyqxA_Ol0HI_1sMx-Lj;256-1 1E1gvJJyrze4xXH0WvCE8ZVrRINlo2LSa;256 1tIxpJvJRZkvKVvNaJTi0mjH8hsMd6UlN;257-1 1awVn_9t9UZoT8iAzYSN7XJ5fB2LNB2px;257 1tgx15i73LGiirMq68RUcgukumsVJclRT;258-1 1pDJq4bX675KnMAgh3mK9esQaJsaXgcCz;258 1Ssl1jTwvA6rt1WWx2RHGo800k0398XGa;263-1 1cCtPPKwAj4YGd6zKcvk3Plin_A3410LQ;263 1okeocX4b76rAwnH3i1PGnULLbYgeej0J;480 10SVOnIeO7Pshua0PLoYTtc5aJD2Ipkh2;483 1XjCOn1hfBHIRcMqCuBPM1Zef1-G-Jq77;485 10IGQcOcQead0-bazuBRjRXppmt_2sEmQ;90-1 1Hj6LFBbuBVEuILjG4dsQIXeyDUPB8U8v;90 1uGLCGjMTzDypn0QasArtQB-rIMSsEfOT;91-1 13JE1OnqW6cCF1tmhIb8Jxfzt36x_yG3i;91 197L1usrWkr9uSZuh-kmBLwc1oU1nSeur;764 svg:764;764-1 svg:764-1;765 svg:765;765-1 svg:765-1;766 svg:766;766-1 svg:766-1;767 svg:767;767-1 svg:767-1;768 svg:768;768-1 svg:768-1;769 svg:769;769-1 svg:769-1;770 svg:770;770-1 svg:770-1;771 svg:771;771-1 svg:771-1;772 svg:772;772-1 svg:772-1;773 svg:773;773-1 svg:773-1"], ["Bar & Bat Mitzvah", "mitzvah", "182 1q6cfzeUnJ1nyNw3xVeF6wiSEwbVg1lS2;187 1icuChVV1M46VS9GBzjFIQKpXITgdEM7L;189 1N2BuMannM9WszFgXV-x8TDBXOL25gn_L;190 1lRy9FaQNirvZr9Rna-TU30-sHO5jAR5P;191 1fOhR8h8U6d8cD4IQHn6kpgsqm-oMKAfO;193 1bvurDnMpo3ucD0E5HKtM09jq8j8jj9MQ;412 1Ue4Y74UxdNBNKUs8bbfg2HZY9WJgl9Ip;459 1Leh7ot7Zb6moZTx266ihwFy7X3f_Im7U;478 10hAP4AjuqHu74RypE5HTdjHrNsm8Ry4Z;51 1P1tpBveK6vBe6KYqQZAQ1VhTa-cyTdBe;547 1hdU_fHoU4VNYCarJtLZ0ULosHwPuKceW;548 1npYRlbZ-YTP0drqe5kEi6SSxkDbY847y;577 1PW0RyeTCR4Gozieq-m9IYClslyszlIap;774 svg:774;774-1 svg:774-1;775 svg:775;775-1 svg:775-1;776 svg:776;776-1 svg:776-1;777 svg:777;777-1 svg:777-1;778 svg:778;778-1 svg:778-1;779 svg:779;779-1 svg:779-1;780 svg:780;780-1 svg:780-1;781 svg:781;781-1 svg:781-1;782 svg:782;782-1 svg:782-1;783 svg:783;783-1 svg:783-1"], ["Birthday", "birthday", "008 10w0HEjRuWWOeU7Z7Hcez2LsztPzcsvU6;009-1 1VUyf20CeTp5TqKaseF6zRFXXdeb9Y71f;009 1_CrZTKjMX3ETZzwSqaS1dlP9G6UADcBV;207 1C5fQgHniMIew0UBUGcDE2sHynOMjDh92;207-1 1cpgbsrt9mrBplkdpCt7ml9bjD6DfTShg;211 1bKTwOSyror_wj69hhMUklZL1onhWjH__;211-1 11kgo6oECUkAJhcLAi0KBuchPncwOPtUo;214 1Zgx9gAm-93ANO2WsiARAHcMULWIpoNcv;248 11VzgYXZkPFfjrhvyXyP5DwXMUwWO6xbE;248-1 1p3G6Uv_gUVmzOXNq7kqzgdrk_5UWLpgj;345 1pjrYBHlplUbbBDMBp_q9vekaGxDKtidT;345-1 13s5OFVizo9sCa9Jzcvuf4mInk3AAmKhD;346 18-dLdhSPi6LMQAZCn5IaqfjI_20665Ii;346-1 1ujl-PsaAykvqy-oVUWv2Cg76FVbY1jGs;349 1KQuq5nt-2Lah54URZW41T6c3IqiBIBYW;349-1 1VieSuzIi17R-OY691V9CLDYLlsrw0X8Q;350 1DwA5KilUmoVel3UFXNCW0uZLr9wJfXqU;350-1 1Rf7yNSgtn0Xqn2XRl7Lk7kWkzaj7iIBy;351-1 1oI6qHKj-6AUaF8Slf07mszeEHk_XNWUM;351 1SgGGYCWngr0vOk3lMLSQk9LFr9xUx3mP;440-1 1S2n9Ri2fgd85UJrSJHH677_SP37DcH_B;440 15jwKVlhHauRYSd79ckrjM1PQ6UpwtF7Z;441-1 1mW8idYcw5ng_pn_fb0hRpToyc72MIBuV;441 11uPfJcGvt6e_tiAHE4h2UP1IIoYXU-hQ;443-1 1hfvZ3izi-s8bdhu2MUlm2WUGWU4UUJMp;443 1CGHsT8jcKIQMbpqOzv6G24gak_Y6Smex;444-1 1a-b1TA9EQ3E7QU0UBqf2UKQJePrzRpEF;444 1BlqyQhTuyRGRZVHKr8GSfUJHJ91Bjz91;447 11NjdLkYCGyP3K2rhohsLkoEVS-84NEv0;448-1 1Zd0tZmeQCgOwEyH47UpoWtnkgiywGYaf;448 1zvCkhUWnQpqzwSzOYWsYqMays8_czi4f;455 1gw2x_NfM3Yx3t8vLYSoANUKodnFSGR4e;456 1CIZC_SfR-2GEFUvP-GXk0nI7fwtOHOpr;461-1 1Gj0Dlt4P6zSX5VWbmEJgsMxE26n3ZTYJ;461 17B3BEI0XQ09HCY4CZNEnJYDKYMVXJa6x"], ["Baby Shower", "babyshower", "181-1 1R_VJKknN4-OZ80_dOytwjqNiK0C4LXsc;181 1xbBQPGptUAljZzlrSr4XOCDA2GybYG0N;184-1 1_kRQ0uZc9TbRzBDD5ByhXLZRlL4Deqc3;184 1ifwCsvg2aAi90ULvXEvil6uKZilcnoQu;195-1 17NrXEH4szZ2rSoRuHeWQeieNggNHQf3W;195 1Azn8pby_LUzjPvZT9ooGS8JR2YdLKcEd;304-1 1q73oAyMT6ujQpa1m2P8uFAi3ADy4FwqW;304 13l4HLLCIzm-Rq8hvg9wa_PiYVxJudTp6;452-1 1tjkrW915aRzZF_UtcpCjPY17eCR-DL1U;452 1EUmfbJB7C61qMwfXEaETnTMmWI553Vy6;457-1 1y6jxpNYC1VQCRr3exUCEOh6b3wJQFxHr;457 1mGWHM4N20SD8MYcL-NCAL3Ip8GlTVhYP;462-1 1j_SWdXP1nhq4wwjWAinCLYTbdsOp6O_n;462 1D4eRx-dG4GtQoH452bWiV90FTjVeX6Y3;466-1 1FHXMnjc3OegwyY18EkLk3AYeZ1nwW_CZ;466 1jgIeqal9Oh4sZgucJ3WZTNn6KLIfMavs;472-1 1enqHtcQz3S1kCmp_tZlARcmfFouNMY86;472 1beR8TE-3EM7_WGykLOANynVwyl-fg_0B;799 svg:799;799-1 svg:799-1;800 svg:800;800-1 svg:800-1;801 svg:801;801-1 svg:801-1;802 svg:802;802-1 svg:802-1"], ["Sports", "sports", "484-1 1BrIoyNj52H6yvJVS8ss8i9FwJ4vszjFQ;484 1fAcxf72NWDp9QroQgdWebS_AIjxDoCM8;501-1 1vFst4M2R18d6unyMeOAiW-1_rq1m5Jxv;501 1k_kJE78UjwG6uJd7n0-4L4GN12iC7enh;510-1* 19Met9haiipnYa8Vx6YxLRBLgEcABJ8YD;510* 1DnC-XZYG72SPVNBBxhwgdc4BQdh2U4Cy;511-1* 1cM_R06_NDIm4Lwb7xA7exWV6SZSBGOLx;511-2* 18BhTDHfmtsl5RwfLm09jUjAQR_sMz470;511-3* 1HYzUkPwiyFYRt9HPXTKsLevpXECEgatL;511-4* 1QAN6qPjXUUc_M21_L5wmYw9dumxY6zod;511* 10HOOFMs6wtlqCCGYuZoec9t-d4Vipygt;512-1* 14ur94tSaxcMxW8k9dw1Hieiy5HTDTtYE;512* 1BW136zp4s34yXh2_EBMMLK1UUjFP_rc3;513-1* 1ou6_iqpZN-4tP-xAXNcCdyNHYGwc4CBo;513-3* 14ndbGFKXID_EaBO2mzd-s2SjCm3azUqY;513-5* 1_-Ai6k--qqPUaXrJwFUJeMMKYs54HLjY;513* 1tmXwdnF0FPpTzniNLK0LxorfY9X0nU3O;514* 1jE5tohUq-ffAFBl9Qq1bM7oI46AhAcLB;515* 1WK6Ea2_QE2YmiLv0dEISbRIOt_sAgTFB;517* 1XF0zhveh76tIvdPY2JMTPu1WraKjuMZF;524* 1_WnJGw322j4ksWWM339w5IIkt9xsi7n9;526-1* 1I9LAMCrk_Bv5tebQ54dDSB2566BrFAKx;526* 1Mkhf_WGY0OOwTjbwTA0GGEmHweljp5Uy;803 svg:803;803-1 svg:803-1;804 svg:804;804-1 svg:804-1;805 svg:805;805-1 svg:805-1;806 svg:806;806-1 svg:806-1"], ["Valentine", "valentine", "036 1v_bud8_P1e6-CTM2OLadAEQsYRBRSM7S;037 1W0WM5G6syVkvY_i2_Ajs-yjglKv_Otuo;038 1-_B4liOtqAD7XqwFfM7IWeJ90_Q9BIAv;039 1r8RL4eDo3RGUYXWngRgiGADVT6oX3S0w;192 1beRbP5-Hii2sU5ceU4lv3grCFu5tQYX5;198 1Pyem5YOnoMA2Dma3ZNbfsPYNLmnEiEDy;363 1UGcX4qJp_20MfXwgGYCY6A_5tMZO2rAd;364 1zCIV9aBnJXv4wzZU8zYw6HlX2ABqbN56;370 1M3i0wrqFJZCQiaCvTIsjeT5qGERNI8bN;373 1khv8_j-65e-aQ7C01xUzr4iJP3O-3cUv;40-1 1DV6v2z5gf1KDrl0hugJ9pKB6r5_2P8bq;41 1UXzRqRHdbnnB_XV5BNOGGIOP51d3LobA;502 1W1z2qyXTM6Zyaw1G_Woc26nZiTyJuFZR;503 11PDMFby6Nb1uK4nh7BTO7IIKLje-Nacy;631 1Uvv-liVyoorb35R8WL2ztZmGHWuNXlIX;633 1GvHb8vy2qSGKnD9IQ3Qn-jdV0XsgDVdz;636 1n7k_VwUwGmmxjqWDLUDZ5sm0yD_F2sK3;700 1t6kgd8lRzfQzVdPjzzPERRJSRdwBMDeZ;702 15WeUsfyYdfV2fKKwcJ_BLc37wbX7kdBs"], ["Halloween", "halloween", "146 1xlV-jVWvHSp53DMM1_s7RbNGQgln9S_4;319-1 1XTCc18ugEmkDGWatiu7YQxmW6aLBVskN;319-1* 1g2i-hQqiUN_gRJtTXP3g2qQ2WmuTljDg;319 1_RODVxC0cgU7yOaedAxnxH_NNo7ltCca;320 1axt0N6ZlQNeuG6lQ4GzG07OMrpQunvhH;321 1kkaSLXA6RrtUqwwOHO3DpBLhYk7Cn4TQ;324 1h6L9x8Mu78q-iHsAJ9cxHVF-Uv7CBudk;402 1Pv0iSU5Tjm4wJgAn5D8tnkSxF8UowBz8;403 1xvVUOsLY20hQKr2CPYdt-aa9CQPyQo1v;404 1ufjqqQczCP_5lubXN35O-SFpMX8r3zOR;405 1z1DMOZttg-UGopWJ3j44zk7FKlsQ6_Jp;536 13Jd8CihiEeR3fzvA4vK-640whS8aECY0;537 1zk6e8EzyOtOfdZNG0Xxkko6EUlJDCQUG;538 1cSaFo3hsuhDAcIrGZkwxfTx0D0wLW3-t;567 1BppL8FG1h1GUHfuVFh6okKf3kPwK3nDM;569 1umclr8XxRufS4QzfeN-Q_UL10ITo4_xo"], ["Fall Festival", "fall", "327 1JUcowr4LXjXoqHNxEBl1BI59aIbu9-HP;334 1f1mHh9NhDow6G4AbI7fxJUptCSHfoUz8;335 1rGMh1AbwmAwiPPAaYOA275bO0FcFCLCa;789 svg:789;789-1 svg:789-1;790 svg:790;790-1 svg:790-1;791 svg:791;791-1 svg:791-1;792 svg:792;792-1 svg:792-1;793 svg:793;793-1 svg:793-1;794 svg:794;794-1 svg:794-1"], ["Sweet 16 & Quinceañera", "sweet16", "197-1 1GCCnRjjXPVrqfImRYsi56A5--DdGuTPo;197 1nFZ1Lx4i2KlNW3fiasxWzS0iLv7PL0yX;201 1cRLoKcYba8X2udOMBrda0PKHlBASqU-D;201-1 1Xd7nOXG2gKf81oY3hbf8DAqeKlqOI012;210 1d-xTA4hHTVTEH5C9JjmgNXGoeWM45_NS;210-1 1Lbow9mquy8aq6PsRb52dM1Y7NNhrXtcr;343-1 1A6WChgyzZws2U72S9xB3Da6Rop_D8fTR;343 1XuMbRpG6jIPU9fFTcUxWZyC-XSLTmOgS;344-1 1442loG-HF4JAZpEfp1mcDcT_BzDCWRJw;344 1m4QQLpGrrya99OKyx4wWj9ZSuBjh1deZ;358-1 1fcAgwY5TonCu1F1_8Xe3orGgLVB8vK1o;358 1a5Bf5BfIu2jAOSBD3eduIzDwE5mYwg-H;421-1 1CSu2Zq9XjxolIHuf7voUkyCPqKtYjtA_;421 1sxltD9dPoSZgl_O9U2FDpMumnksoLTfn;422-1 1zpWzpJEqYb_wzJh4Ivn8RHjwVdl_X7V_;422 1I5At0S6u5W-AlMtAPcMWmO49-XVzul6Z;427-1 1io0gYb4lzOfaBe1-xDafq49a28OW5c00;427 1f5IurHJiYG_ZYdaAgyyGAza8k-uY_0cl;428-1 1UVZHCBBkeKXkLZRSfTU7yD7Y03K0vg3T;428 1AQdrDXhHFa7vDsK6_U04fNzIEPYWYVpz;433-1 1jSTcXpC7d-tp4MzBL56rli_uDF_vSIui;433 1DYBRlhakZgEHijGBZqlWZESG9YsKOlLG;450-1 1mEW4bg8mkOA4Sg2Wz6qYIEjOfDFo7qLr;450 1iJ1Lpc7kVBot71RcTGCdGKYbTf6ISkHP;451-1 1nmi9BHh3RmMDj5kzQbXWbDTmP1tPJCT_;451 1fSe5tHePbK6zDEdmPqmtCpaqrrn7J1CE"], ["Tropical", "tropical", "002-1 1tqkEzBOQK45eY5hzbzWRfoOpxytmXEP3;002 1os7uunpa2Og4cM7t8u1pOVSMpCuDn-Ii;121-1 1zO7dBQhbyl7gkyW4Avpf5aPQ8qlXTSlQ;121 1zZkszr0qJY3FYS2VbLpkEjMUlyeQPIUc;231-1~ 1VbhFq1Y8_N-7gfxLcaspHeGAOeoxrx5w;231 1DpqsWptDK6ctZUCcSlzU82qr4tKLDmMK;291-1 1bdxhSP8DWMap3AHXo-NrJeyhuMTgyEdl;291-1* 14hT9wKussFv7kwcttSgAROGex8XQVL11;291 17oxAO_99aefWy2_6fQFu6T8AKqdUpaOf;296-1 1pD6iUGDI-OVT-xv_zFTYArS-kzMZwHLm;296 1SfdI1XXIGc1v7fBTB3M8wXPVBVVmbf2j;P2~ 10Ug8ULUGY12Pl6706vKYb7GlTGdKZ9KV;P4~ 11CJrm_9nfBYFRZTT-qxIbVj4yeQt6lgD;P6~ 1-iUtXb9UXW_YIP0X9CTNdKe5jVmYCz15;P8~ 1ifT9iLHBRz7D-9jEo8PFQKkW4_wi6fPJ;P10~ 1b1ZkgSpw9eKs_bj8rkOcBa4XtF1zD-O2;P12~ 1tzlBJ1EAPFeIzTaAvzcu9WUAcm1PVXkD;P14~ 1vILvs7XQA9ZCWQSKpUuYFEfBx0VLgu-p;P16~ 1L67pu1UIihaNxI72AZj0m-0hovZaY6gi;P18~ 1oM7hi4DNQPF_31thb493LEROBWqVsBmJ;P20~ 18jk0v6pYrWVY9govEUjPdTI0R7qdGMZw;P22~ 1_heUKalhkw9uO6xJySWEd3US2LY96mvA;P24~ 14sg22FVO-8H8DdNwI0winKM7Zpt9dpkn;231-1 1gxpK9L2o5UkdDvSK5kEswb2mj6ShT4xQ;288 11cGF2JMDQea7vUUd8NH_T8pQfcNgkrB4;288-1 19qCIoeyWj-m1O6njnZ_rHBa0suz8565v;289 1T90UXR-B14vrMNykBfjPeLpbKE19LtNa;289-1 1MRexWAZCLSabp_-8WSrGFY5TGjNuyM8P;290 14kK0NlAiooQH8a-j0qn7C9i1EQ0aEF22;290-1 1WoAF3fGQGG2hQN7wWnHSUeRWiMQLs4C3;292 1XoM9f3Lkb96oouFNENWY5a_4BUiHP3GV;292-1 1KQhVrMP9hvXa_b6etelUmvyRrlkO-pvX;298 1StPF8Qps92O3AHXg89xigLJNN76EQ_Lr;298-1 1UffUmBDsyO64LjzKwLsG3HeI-i7E35tY;299-2 1nb6TFD7yq48-LFdwfbTADP7dhUM18mxO;300 1hW9sDLIgERU82q6XO9uWTOFH5u4z3kQW;300-1 1QMOWBq4dvIBYpL_0qQ9ZnH1G9UylXhu1;303 1An8S-gg4Vn3jEgGKSx0tdCfmvFK8R8QC;303-1 1g8Wh6zjdMCJMsliIQZ_divAU_tPxHSPN;308-1 1TIQf-9zM4gOx-LBGiLJXwihC-uoWudBJ;308 1DyqzhWgQrfryQO2uS1_43leMsu5Qi2Z-;310 1_AraRwf9and4yejAM-KpH7uamZfbWrsJ;310-1 1OputHZc_Ez0qS5bOlrZNvoudX7s4lhCM;430 1Tn0A_y7G5M0oU0EWq6bsgAUGdq4SUv8U;430-1 1lm5HU7Nm4UXQJB-UrMLlUx1G3Psz0Bmy"], ["Mardi Gras", "mardigras", "194 1TX6c4wWpIF-iPbQGKyg4eSzYGfXozKzz;199 1f7RLi1aALvZJIu2gbnfF9jgUiBWhK0x9;369 1F3yfFkxP8W3o1L9WvGbWuF1ZF2gMpmtA;375 1SWEFaJ9F5uI_4MYKb7Ak5w7W-1RjHgCQ;42 1wSnvldP3Fevww2AosK7pcDzqHa7E61La;708 1IZXh5f3K8t2AIa8LbleqWHm5ZrvEHK-W;718 1SbBCE7DkCsEJLP2a6wFweLjRvtXpyDB9;042-1 1TzOf-ffZHN0YvLgwNe_o1TPU8iUPeVnB;795 svg:795;795-1 svg:795-1;796 svg:796;796-1 svg:796-1;797 svg:797;797-1 svg:797-1;798 svg:798;798-1 svg:798-1"], ["All Others", "others", "509 1EuSOOl98zpX8WFi1NOvOyLsS0mWEwKFH;646-1 1i48T1OH_v5AZNxI4L3sAlsH1G3R8TRbL;646 1JJafvLdotqeUX7MC28ftxRALal0gDgit;658-1 1EH6B0ulkzDlf2nx7QdQHr1Z2Lej8a3S5;658 1HOoepg_kuLddwZbesn2S4h7zYiZxxOxz;662-1 1JhcZgNZf3ySRrntGw5t1fEGmKBS8oz-4;662 1emWmVStx1SaEb_VHDy7VSO2PzrqH75Q0;757-1 1yfZWeTeRPljevbbqKNfkDdfZDDfwnT_6;757 12e476BXyCy_3aSUDqQqZKtl0kCwAsZmd;807 svg:807;807-1 svg:807-1;808 svg:808;808-1 svg:808-1;809 svg:809;809-1 svg:809-1;810 svg:810;810-1 svg:810-1"]];
var PATCH=window.MMPATCH||{"1WeE2YY8g35NrJB-LLVFX4ag8z9d_9OAr": [[17, 92.6, 83, 95.8, "d"]], "1p1fecp0WVTxmcZVEXIgxkxG8Nik-KmKl": [[14, 94.9, 86, 98.2, "d"]], "1OR-ZeYW5f0e-yoE5lCyeQpYfnr8kGgiZ": [[59, 92, 98, 96, "d"]], "1hfpTSrIuSWzFE7RAgQcaEriAkDSM6zJl": [[24, 86.8, 76, 90.2, "d"]], "1rJQ9KPy15tLIiRhA5jDadyV35Rkgbpz1": [[9, 93, 33, 97.6, "d"]], "1e3NUEb3aq2TRoiJsy5niCGevsEzF__0W": [[20, 96, 80, 99.2, "d"]], "1jKomfOArS_CsBZB_hJzm2uEV7eB6KPGB": [[58, 92.8, 86, 97.6, "d"]], "1wUx_wYxkLJzkPvK4fceJ-jSkn_P5B4EB": [[12, 86.3, 88, 90.2, "d"]], "1ZlQtReh8-6LDFPd9twUGErfhP4jq7cxV": [[59, 87.8, 86, 92.6, "d"]], "1pdV-NLhNC6ONGbuVof3DC_ZaSxcnpBoS": [[14, 94.7, 86, 98, "d"]], "1ovAdMJArl8A3nLfH_ouXuoobSUbbzGyA": [[17, 86.3, 83, 89.8, "d"]], "1SRloJ4PyH7GIXUlm3GwGR1A29kUxzRB0": [[13, 95.5, 92, 98.7, "l"]], "1_AO1nOrfW1U6oXlpe89XMaXiABSHDTph": [[14, 89, 82, 92.3, "l"]], "1UuzwLF-zHbn42i-lerIyz3MxUpvlvFPX": [[21, 93.8, 79, 97, "l"]], "1sNheXF4gI1VxfJ9VHZcLXJaIxTrvf9Tq": [[15, 94.1, 85, 96.4, "l"]], "1QKg00YrMy4P8WhN30rQ-1d6AIq4l3fVM": [[19, 83.3, 83, 86.8, "d"]], "1VxrOWWkr-mVzengb9kMQpZ1QaBq3AZFn": [[22, 84.6, 80, 87.2, "l"]], "1GuD5fDJwPbbpL8v65c4b3muYbeCsTXyZ": [[15, 92, 53, 97.6, "d"]], "1ob-AZtjBgEsEczrNjpWGHwym4JjTnD39": [[23, 93.8, 78, 98.6, "l"]], "1mq9FiAtjpxtVJTsvCgQlmx1koV9W9oXw": [[64, 44.6, 89, 49, "l"]], "1OIH3q8wAzoUrxTFRqQlYNarLJc6GwH1T": [[3.5, 92.8, 26, 97.8, "l"]], "1OJz3aHXL99t26EbQOxW56o9Lv3GvcaSm": [[61, 71, 85, 75.2, "l"]], "1TzaaGUpsvMPyYCrwBF_q0PRsqePklzuZ": [[54, 78.8, 90, 84, "d"]], "1gMtbKjLTQcekREtCI1iuiEGgIrWpFxmQ": [[62, 89.2, 84, 93.2, "l"]], "1F33hv_TvbwhDwcuxPPo_c8gZx-1SVdN7": [[13, 96.4, 87, 99.6, "d"]], "1qWR5hiGBwdLOAD_SmC5kXYUiZ3gFA-1u": [[22, 92.1, 80, 96, "d"]], "1uGLCGjMTzDypn0QasArtQB-rIMSsEfOT": [[15, 95.8, 85, 99.2, "l"]], "1Hj6LFBbuBVEuILjG4dsQIXeyDUPB8U8v": [[62, 88.8, 90, 93.4, "l"]], "197L1usrWkr9uSZuh-kmBLwc1oU1nSeur": [[11, 96.4, 88, 99.9, "d"]], "13JE1OnqW6cCF1tmhIb8Jxfzt36x_yG3i": [[58, 93.4, 87, 98, "d"]], "1LHg0zI9nSCQZJ5SZIH6H_lm1mi-7inJe": [[59, 94.6, 87, 98.8, "d"]], "1cRLoKcYba8X2udOMBrda0PKHlBASqU-D": [[25, 93.8, 75, 96.8, "d", "#ffffff"]], "1Xd7nOXG2gKf81oY3hbf8DAqeKlqOI012": [[64, 92, 86, 95.2, "d", "#ffffff"]], "1I7EGI7EOLgoQBrqIGlLfLG4z5ivZ58WN": [[13, 93.7, 86, 96.4, "l"]], "1TzOf-ffZHN0YvLgwNe_o1TPU8iUPeVnB": [[67, 91.8, 89, 96.4, "l"]], "1DpqsWptDK6ctZUCcSlzU82qr4tKLDmMK": [[20, 95, 80, 98, "l"]], "1VbhFq1Y8_N-7gfxLcaspHeGAOeoxrx5w": [[21, 95.4, 79, 98.4, "l"]], "1pQE7nGe69TpC4TQ4X9efg9QmF_AyA4-A": [[21, 95.2, 79, 98, "l"]], "1wSnvldP3Fevww2AosK7pcDzqHa7E61La": [[13, 93.7, 86, 96.4, "l"]], "1SbBCE7DkCsEJLP2a6wFweLjRvtXpyDB9": [[20, 94.7, 80, 97.6, "l"]], "1oEryHKW_NV0rit4yC9T5xebdcRtjhyxP": [[12, 94.5, 88, 97.4, "l"]], "1JDy2g6sgXpEo-FLHSCfSwJWx694ZvYJl": [[57, 91.2, 87, 95.6, "l"]], "1JUcowr4LXjXoqHNxEBl1BI59aIbu9-HP": [[20, 90.4, 80, 92.6, "l"]], "1v_bud8_P1e6-CTM2OLadAEQsYRBRSM7S": [[19, 92.6, 81, 95.2, "d"]], "1W0WM5G6syVkvY_i2_Ajs-yjglKv_Otuo": [[18, 93.5, 82, 96, "l"]], "1-_B4liOtqAD7XqwFfM7IWeJ90_Q9BIAv": [[12, 90.7, 84, 93.4, "d"]], "1r8RL4eDo3RGUYXWngRgiGADVT6oX3S0w": [[18, 79.9, 82, 82.5, "d"]], "1DV6v2z5gf1KDrl0hugJ9pKB6r5_2P8bq": [[21, 92.5, 79, 95, "l"]], "1UXzRqRHdbnnB_XV5BNOGGIOP51d3LobA": [[16, 92, 84, 94.8, "d"]], "1Uvv-liVyoorb35R8WL2ztZmGHWuNXlIX": [[22, 96, 78, 98.8, "l"]], "1GvHb8vy2qSGKnD9IQ3Qn-jdV0XsgDVdz": [[19, 91.4, 83, 93.5, "d"]], "1n7k_VwUwGmmxjqWDLUDZ5sm0yD_F2sK3": [[22, 96.6, 78, 99.4, "l"]], "1t6kgd8lRzfQzVdPjzzPERRJSRdwBMDeZ": [[19, 90.1, 81, 92.8, "l"]], "15WeUsfyYdfV2fKKwcJ_BLc37wbX7kdBs": [[24, 87, 80, 89.5, "d"]], "1P1tpBveK6vBe6KYqQZAQ1VhTa-cyTdBe": [[20, 96.6, 80, 98.8, "d"]], "1JJafvLdotqeUX7MC28ftxRALal0gDgit": [[19, 95.6, 81, 98.2, "l"]], "1i48T1OH_v5AZNxI4L3sAlsH1G3R8TRbL": [[63, 94.8, 87, 98.8, "l"]], "1HOoepg_kuLddwZbesn2S4h7zYiZxxOxz": [[18, 91.7, 80, 94.3, "l"]], "1EH6B0ulkzDlf2nx7QdQHr1Z2Lej8a3S5": [[62, 88.4, 86, 92.6, "l"]], "1emWmVStx1SaEb_VHDy7VSO2PzrqH75Q0": [[22, 95.2, 78, 97.6, "l"]], "1JhcZgNZf3ySRrntGw5t1fEGmKBS8oz-4": [[63, 86.2, 87, 90.3, "l"]], "12e476BXyCy_3aSUDqQqZKtl0kCwAsZmd": [[34, 84, 74, 88, "d", "#fdf0f6"]], "1yfZWeTeRPljevbbqKNfkDdfZDDfwnT_6": [[9.5, 35.5, 23, 39.8, "d", "#fdf0f6"], [79, 85.5, 92, 89.8, "d", "#fdf0f6"]]};
// how often each design was picked in the past 12 months, by list
var PICKS={wedding:{'279':3,'274':2,'176':2,'003':1,'134':1,'140':1,'149-1':1,'275':1,'281':1,'362':1,'408':1,'494':1},
christmas:{'150':2,'009':1,'27-1':1,'28-22':1,'332-1':1,'355':1},birthday:{'345':1,'456':1},graduation:{'15':1,'90':1,'255':1},
corporate:{'399':1},halloween:{'569':1},mardigras:{'718':1}};
var SITE='siphotoboothatl.com',PHONE='+19432552632',MAIL='siphotoboothatl@gmail.com';
var root=document.getElementById('mmtp');
if(!root||root.dataset.on)return;root.dataset.on='1';
document.title='Templates | SI Photo Booth';
var rb=document.querySelector('meta[name=robots]');
if(!rb){rb=document.createElement('meta');rb.name='robots';document.head.appendChild(rb)}
rb.content='noindex';
var fl=document.createElement('link');fl.rel='stylesheet';fl.href='https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;700&family=Playfair+Display:wght@600&display=swap';document.head.appendChild(fl);
var css="#mmtp{--bg:#fff6f8;--card:#fff;--ink:#1d1a16;--mut:#6f675d;--acc:#d81b7a;background:var(--bg);color:var(--ink);font-family:\"DM Sans\",system-ui,sans-serif;line-height:1.45;text-align:left;min-height:100vh;padding-bottom:150px}\n#mmtp *{box-sizing:border-box;margin:0;padding:0}\n#mmtp [hidden]{display:none!important}\n#mmtp a{color:var(--ink)}\n#mmtp .mmhead{text-align:center;padding:26px 16px 0}\n#mmtp h1{font-family:\"Playfair Display\",serif;font-weight:600;font-size:clamp(28px,7vw,46px);line-height:1.15;color:var(--ink)}\n#mmtp .kicker{letter-spacing:.2em;text-transform:uppercase;font-size:12px;color:var(--acc);font-weight:700;margin-top:8px}\n#mmtp #mm-lead{color:var(--mut);margin-top:10px}\n#mmtp #mm-main{max-width:1120px;margin:0 auto;padding:0 8px}\n#mmtp h2{font-family:\"Playfair Display\",serif;font-weight:600;font-size:26px;margin-top:14px;color:var(--ink)}\n#mmtp .cats{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;margin-top:20px}\n@media(min-width:720px){#mmtp .cats{grid-template-columns:repeat(3,minmax(0,1fr))}}\n#mmtp .cat{display:flex;align-items:center;justify-content:center;text-align:center;min-height:84px;padding:12px 10px;background:var(--card);border:2px solid transparent;border-radius:14px;box-shadow:0 4px 16px rgba(0,0,0,.08);color:var(--ink);text-decoration:none;font-family:\"Playfair Display\",serif;font-weight:600;font-size:19px;cursor:pointer;line-height:1.3}\n#mmtp .cat:hover,#mmtp .cat:focus-visible{border-color:var(--acc)}\n#mmtp .back{display:inline-block;margin-top:16px;color:var(--ink);text-decoration:none;font-family:inherit;font-weight:700;font-size:15px;border:1px solid var(--acc);border-radius:99px;padding:8px 15px;background:transparent;cursor:pointer;line-height:1.3}\n#mmtp .intro{color:var(--mut);font-size:15px;margin:4px 0 14px}\n#mmtp .list{display:flex;gap:6px;align-items:flex-start}\n#mmtp .col{flex:1 1 0;display:flex;flex-direction:column;gap:6px;min-width:0}\n#mmtp .design{display:flex;flex-direction:column;gap:6px;min-width:0;scroll-margin-top:70px}\n#mmtp .card{display:block;width:100%;min-width:0;scroll-margin-top:70px;background:var(--card);border:2px solid transparent;border-radius:9px;box-shadow:0 3px 14px rgba(0,0,0,.1);padding:3px;cursor:pointer;color:var(--ink);font-family:inherit;text-align:center;text-transform:none;letter-spacing:0}\n#mmtp .card:focus-visible{outline:3px solid var(--acc)}\n#mmtp .top{display:block;font-size:12px;font-weight:700;line-height:1.3;padding:1px 0 3px}\n#mmtp .up{color:var(--acc)}\n#mmtp .fx{container-type:inline-size;display:block;width:100%;margin:0 auto;background:#fff}\n#mmtp .fr{display:block;position:relative;width:100%;overflow:hidden;background:#f1ece3}\n#mmtp .fr img{position:absolute;top:0;left:0;width:100%;height:auto;max-width:none;border:0;border-radius:0;box-shadow:none}\n#mmtp .fr canvas{position:absolute;display:block}\n#mmtp .fr svg.st{position:absolute;left:0;top:0;width:100%;height:100%;display:block;pointer-events:none;font-family:\"DM Sans\",Arial,sans-serif;font-weight:700}\n#mmtp .foot{text-align:center;color:var(--mut);font-size:14px;margin-top:34px}\n#mmtp dialog{border:0;margin:0;width:100%;max-width:100%;height:100%;height:100dvh;max-height:100%;max-height:100dvh}\n#mmtp dialog.zoom{padding:10px 0 14px;background:rgba(29,26,22,.98);color:#fff;flex-direction:column;align-items:center;gap:8px}\n#mmtp dialog.zoom[open]{display:flex}\n#mmtp .zhead{display:flex;align-items:center;gap:10px;width:100%;max-width:520px;padding:0 12px}\n#mmtp .zhead p{flex:1;font-weight:700;text-align:center;font-size:17px;color:#fff}\n#mmtp .arrow{flex:none;width:44px;height:44px;border-radius:50%;border:0;background:#fff;color:var(--ink);font-size:24px;line-height:1;cursor:pointer}\n#mmtp .arrow:disabled{opacity:.3}\n#mmtp .track{flex:1;min-height:0;width:100%;display:flex;overflow-x:auto;overflow-y:hidden;scroll-snap-type:x mandatory;scrollbar-width:none}\n#mmtp .slide{flex:0 0 100%;min-width:0;height:100%;scroll-snap-align:start;display:flex;align-items:center;justify-content:center;overflow:hidden}\n#mmtp .acts{display:flex;gap:10px;width:100%;max-width:452px;padding:0 16px}\n#mmtp .acts button{flex:1;border:0;border-radius:99px;padding:13px 8px;font-family:inherit;font-size:16px;font-weight:700;cursor:pointer;background:#fff;color:var(--ink)}\n#mmtp .acts .go{background:var(--acc);color:#fff}\n#mmtp dialog.me{padding:0;background:var(--bg);color:var(--ink);overflow-y:auto}\n#mmtp .wrap{max-width:520px;margin:0 auto;padding:12px 16px 32px;display:flex;flex-direction:column;gap:14px}\n#mmtp .mtop{display:flex;align-items:center;gap:12px}\n#mmtp .me .back{flex:none;margin:0;font-size:16px}\n#mmtp #mm-msg,#mmtp .ctitle{flex:1;text-align:right;font-family:\"Playfair Display\",serif;font-weight:600;font-size:22px}\n#mmtp #mm-mine{display:flex;justify-content:center}\n#mmtp #mm-mine .fx{box-shadow:0 4px 16px rgba(0,0,0,.14);margin:0}\n#mmtp .me label{display:block;font-weight:700;font-size:19px}\n#mmtp .me input{display:block;width:100%;min-width:0;margin-top:6px;border:2px solid var(--acc);border-radius:12px;padding:15px 14px;font-family:inherit;font-weight:400;font-size:21px;background:#fff;color:var(--ink);min-height:58px}\n#mmtp .btn{display:block;text-align:center;text-decoration:none;font-weight:700;border-radius:99px;font-size:19px;padding:16px 8px;background:var(--acc);color:#fff;border:2px solid var(--acc)}\n#mmtp .btn.alt{background:#fff;color:var(--ink)}\n#mmtp .logo{text-align:center;font-size:17px}\n#mmtp .seg{display:grid;grid-template-columns:1fr 1fr;gap:10px}\n#mmtp .seg button{border:2px solid var(--acc);border-radius:99px;background:#fff;color:var(--ink);font-family:inherit;font-weight:700;font-size:17px;padding:12px 6px;cursor:pointer}\n#mmtp .seg button[aria-pressed=true]{background:var(--acc);color:#fff}\n#mmtp .note{font-size:14px;color:var(--mut);text-align:center}\n#mmtp .pv{position:sticky;top:0;z-index:2;background:var(--bg);border:0;padding:6px 0;cursor:zoom-in;width:100%}\n#mmtp .pv canvas{display:block;margin:0 auto;box-shadow:0 4px 16px rgba(0,0,0,.18)}\n#mmtp .pv canvas.tall{height:40vh;width:auto;aspect-ratio:1/3}\n#mmtp .pv canvas.land{width:100%;height:auto;max-width:440px}\n#mmtp .pv.big{position:static;cursor:zoom-out}\n#mmtp .pv.big canvas.tall{height:auto;width:100%;max-width:420px}\n#mmtp .colors{display:flex;gap:10px;justify-content:space-between;margin-top:8px}\n#mmtp .sw{width:46px;height:46px;border-radius:50%;border:1px solid #cfc3ae;cursor:pointer}\n#mmtp .sw[aria-pressed=true]{outline:3px solid var(--acc);outline-offset:2px}\n#mmtp .lbl{font-weight:700;font-size:19px}\n#mmtp .me input[type=file]{font-size:16px;padding:12px}\n#mmtp .check{font-size:12px}\n#mmtp .cg{display:flex;flex-wrap:wrap;gap:6px}\n#mmtp .cc{background:#fff;padding:2px;border:1px solid #999}\n#mmtp .cc b{display:block;font-size:11px;line-height:1.2}\n#mmtp .cut{display:block;overflow:hidden}\n#mmtp .sc{display:block;position:relative}\n#mmtp .tick{position:absolute;left:0;width:28px;border-top:1px solid #c0006a;font-style:normal;font-size:8px;line-height:1;color:#c0006a}\n#mmtp .tools{position:sticky;top:0;z-index:5;display:flex;gap:8px;align-items:center;justify-content:space-between;background:var(--bg);padding:8px 0;margin-bottom:6px}\n#mmtp .vbtn{flex:none;height:42px;border:2px solid var(--acc);border-radius:99px;background:#fff;color:var(--ink);font-family:inherit;font-weight:700;font-size:15px;text-transform:none;letter-spacing:0;padding:0 18px;cursor:pointer}\n#mmtp .jump{display:flex;gap:6px;min-width:0}\n#mmtp .jump input{width:128px;min-width:0;height:42px;border:2px solid var(--acc);border-radius:99px;padding:0 14px;font-family:inherit;font-size:16px;background:#fff;color:var(--ink)}\n#mmtp .jump button{flex:none;height:42px;border:0;border-radius:99px;background:var(--acc);color:#fff;font-family:inherit;font-weight:700;font-size:15px;text-transform:none;letter-spacing:0;padding:0 16px;cursor:pointer}\n#mmtp .nomatch{text-align:center;font-weight:700;margin-bottom:8px}\n#mmtp .card.hit{outline:4px solid var(--acc);outline-offset:2px}\n#mmtp .totop{position:fixed;left:12px;bottom:18px;z-index:99;border:0;border-radius:99px;background:var(--ink);color:#fff;font-family:inherit;font-weight:700;font-size:15px;text-transform:none;letter-spacing:0;padding:12px 18px;box-shadow:0 4px 14px rgba(0,0,0,.3);cursor:pointer}\n#mmtp .grid .list,#mmtp .grid .col,#mmtp .grid .design{gap:4px}\n#mmtp .grid .card{border-width:1px;padding:1px;border-radius:5px}\n#mmtp .grid .top{font-size:10px;padding:0}\n#mmtp .grid .up{display:none}\n";
var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
root.innerHTML="<div class=\"mmhead\"><h1>Choose your template</h1><p id=\"mm-lead\">What are you celebrating?</p></div>\n<div id=\"mm-main\"></div>\n<dialog class=\"me\" id=\"mm-pick\" aria-labelledby=\"mm-msg\"><div class=\"wrap\">\n<div class=\"mtop\"><button type=\"button\" class=\"back\" id=\"mm-backd\">← Back</button><span id=\"mm-msg\"></span></div>\n<div id=\"mm-mine\"></div>\n<label>Names to print on your template<input id=\"mm-who\" placeholder=\"Emma &amp; James\" maxlength=\"80\"></label>\n<label>Hashtag or custom wording (optional)<input id=\"mm-words\" placeholder=\"#EmmaAndJames\" maxlength=\"120\"></label>\n<label>Event date<input id=\"mm-date\" type=\"date\"></label>\n<label>Your name<input id=\"mm-name\" autocomplete=\"name\"></label>\n<a id=\"mm-sms\" class=\"btn\" href=\"#\">Text us my pick</a>\n<a id=\"mm-mail\" class=\"btn alt\" href=\"#\">Email us my pick</a>\n<p class=\"logo\">Have a logo or photo? Tap Email and attach it.</p>\n</div></dialog>\n<dialog class=\"me\" id=\"mm-custom\" aria-labelledby=\"mm-ctitle\"><div class=\"wrap\">\n<div class=\"mtop\"><button type=\"button\" class=\"back\" id=\"mm-cback\">← Back</button><span class=\"ctitle\" id=\"mm-ctitle\">Custom design</span></div>\n<div class=\"seg\"><button type=\"button\" id=\"mm-s26\" aria-pressed=\"true\">2x6 strip</button><button type=\"button\" id=\"mm-s46\" aria-pressed=\"false\">4x6</button></div>\n<p class=\"note\">2x6 is standard. 4x6 is an upgrade.</p>\n<button type=\"button\" class=\"pv\" id=\"mm-pv\" aria-label=\"Preview of your design. Tap to make it bigger or smaller\"><canvas id=\"mm-cv\" class=\"tall\" width=\"600\" height=\"1800\"></canvas></button>\n<label>Names to print<input id=\"mm-cwho\" placeholder=\"Emma &amp; James\" maxlength=\"40\"></label>\n<label>Hashtag or custom wording (optional)<input id=\"mm-cwords\" placeholder=\"#EmmaAndJames\" maxlength=\"60\"></label>\n<label>Event date<input id=\"mm-cdate\" type=\"date\"></label>\n<div><span class=\"lbl\">Background color</span><div class=\"colors\" id=\"mm-colors\"></div></div>\n<label>Logo (optional)<input id=\"mm-clogo\" type=\"file\" accept=\"image/*\"></label>\n<label>Your name<input id=\"mm-cname\" autocomplete=\"name\"></label>\n<a id=\"mm-csms\" class=\"btn\" href=\"#\">Text us my design</a>\n<a id=\"mm-cmail\" class=\"btn alt\" href=\"#\">Email us my design</a>\n<p class=\"logo\">Your logo stays on your phone. To send it, tap Email and attach it.</p>\n</div></dialog>\n<dialog class=\"zoom\" id=\"mm-zoom\" aria-labelledby=\"mm-ztitle\">\n<div class=\"zhead\"><button type=\"button\" class=\"arrow\" id=\"mm-prev\" aria-label=\"Previous design\">‹</button><p id=\"mm-ztitle\" aria-live=\"polite\"></p><button type=\"button\" class=\"arrow\" id=\"mm-next\" aria-label=\"Next design\">›</button></div>\n<div class=\"track\" id=\"mm-track\"></div>\n<div class=\"acts\"><button type=\"button\" id=\"mm-close\">Close</button><button type=\"button\" class=\"go\" id=\"mm-go\">Choose this one</button></div>\n</dialog>\n";
function $(id){return document.getElementById(id)}
function make(p,tag,cls,text){var e=document.createElement(tag);if(cls)e.className=cls;if(text)e.textContent=text;p.appendChild(e);return e}
// our own designs: "svg:number" is a vector drawing inside one pack file; "/path" is a picture file on this site
var PACK='/templates/packs/si-drawn.txt',packs={},urls={},PACKW='/templates/packs/si-western.txt';
function vec(id){return id.slice(0,4)==='svg:'}
function mine(id){return id.charAt(0)==='/'||vec(id)}
function svgUrl(key){
  var u=/^(811|812|813|814|815|816|817|818|819|820|821|822)(-1)?$/.test(key)?'/templates/packs/si-corporate.txt':/^(789|790|791|792|793|794)(-1)?$/.test(key)?'/templates/packs/si-fall.txt':/^(795|796|797|798)(-1)?$/.test(key)?'/templates/packs/si-mardi.txt':/^(799|800|801|802)(-1)?$/.test(key)?'/templates/packs/si-baby.txt':/^(803|804|805|806)(-1)?$/.test(key)?'/templates/packs/si-sports.txt':/^(807|808|809|810)(-1)?$/.test(key)?'/templates/packs/si-others.txt':/^78[4-8](-1)?$/.test(key)?PACKW:PACK;
  packs[u]=packs[u]||fetch(u).then(function(r){if(!r.ok)throw new Error(r.status);return r.text()}).then(function(t){return JSON.parse(t.slice(t.indexOf('\n')+1))});
  return packs[u].then(function(p){
    if(!urls[key]){
      var s=p.s[key],defs=s[1]+s[0].map(function(i){return '<path id="'+i+'" d="'+p.g[i]+'"/>'}).join('');
      urls[key]=URL.createObjectURL(new Blob(['<svg xmlns="http://www.w3.org/2000/svg" width="'+s[3]+'" height="'+s[4]+'" viewBox="0 0 '+s[3]+' '+s[4]+'"><defs>'+defs+'</defs>'+s[2]+'</svg>'],{type:'image/svg+xml'}));
    }
    return urls[key];
  },function(e){packs[u]=null;throw e});
}
function src(id,w){if(mine(id)){var p=id.split('|');return p[2]&&w<900?p[2]:p[0]}return 'https://lh3.googleusercontent.com/d/'+id+'=w'+w+'-rw'}
function src2(id,w){return 'https://drive.google.com/thumbnail?id='+id+'&sz=w'+w}
var failed=[];
function num(l){var m=/^(\d+)/.exec(l);return m?parseInt(m[1],10):1e6}
function base(l){var m=/^(\d+)/.exec(l);return m?m[1]:l}
function natural(a,b){return a.localeCompare(b,'en',{numeric:true})}
// parse "label[flag] id;..." lists
var cats=DATA.map(function(c){
  var seen={},items=c[2].split(';').filter(Boolean).map(function(s){
    var p=s.split(' '),l=p[0],flag=/[*~]$/.test(l)?l.slice(-1):'';
    if(flag)l=l.slice(0,-1);
    var base_=base(l);
    if(seen[l]){seen[l]++;l=l+' '+String.fromCharCode(63+seen[l])}else seen[l]=1;
    return {label:l,id:p[1],flag:flag,base:base_,cat:c[0]};
  });
  var groups=[],by={};
  items.forEach(function(it){if(!by[it.base]){by[it.base]=[];groups.push(by[it.base])}by[it.base].push(it)});
  groups.forEach(function(g){g.sort(function(a,b){return natural(a.label,b.label)})});
  function picks(g){return g.reduce(function(n,it){return n+((PICKS[c[1]]||{})[it.label]||0)},0)}
  var TOP={"corporate":["399","811","814","813","812","822","820","395","413","815","817","816","818","819","821"]};
  function rank(g){var i=(TOP[c[1]]||[]).indexOf(g[0].base);return i<0?999:i}
  groups.sort(function(a,b){return rank(a)-rank(b)||picks(b)-picks(a)||num(a[0].label)-num(b[0].label)||natural(a[0].label,b[0].label)});
  return {name:c[0],slug:c[1],groups:groups,count:items.length};
});
// finds a quiet band near the bottom of a design for the website line.
// d = RGBA pixels of the visible design at 150 px per inch (W x H). Returns centre x, middle y, size (all in px of d), colours.
function mmSpot(d,W,H){
  var SLOT=[[241,68,64],[168,207,84],[111,183,186],[61,76,83],[255,51,221],[255,85,51]];
  var n=W*H,E=new Uint8Array(n),F=new Uint8Array(n),x,y,i;
  for(y=0;y<H;y++)for(x=0;x<W;x++){
    i=(y*W+x)*4;
    var r=d[i],g=d[i+1],b=d[i+2],k=x<W-1?i+4:i,m=y<H-1?i+W*4:i;
    var e1=Math.abs(r-d[k])+Math.abs(g-d[k+1])+Math.abs(b-d[k+2]),e2=Math.abs(r-d[m])+Math.abs(g-d[m+1])+Math.abs(b-d[m+2]);
    E[y*W+x]=(e1>42||e2>42)?1:0;
    for(var s=0;s<SLOT.length;s++)if(Math.abs(r-SLOT[s][0])+Math.abs(g-SLOT[s][1])+Math.abs(b-SLOT[s][2])<18){F[y*W+x]=1;break}
  }
  function integ(a){var t=new Int32Array((W+1)*(H+1));for(var y=0;y<H;y++){var row=0;for(var x=0;x<W;x++){row+=a[y*W+x];t[(y+1)*(W+1)+x+1]=t[y*(W+1)+x+1]+row}}return t}
  var IE=integ(E),IF=integ(F);
  function sum(t,x0,y0,x1,y1){return t[y1*(W+1)+x1]-t[y0*(W+1)+x1]-t[y1*(W+1)+x0]+t[y0*(W+1)+x0]}
  var wide=W>H,sizes=[14,13,12,11,10];
  var xs=wide?[0.5,0.26,0.74,0.14,0.86]:[0.5];
  function box(em,cx,yb){var bw=Math.round(em*14.2),bh=Math.round(em*1.3),x0=Math.max(0,Math.round(cx*W-bw/2)),x1=Math.min(W,x0+bw),y1=yb,y0=yb-bh;return [x0,y0,x1,y1]}
  // no detail inside the line or just above it
  function clear(q){var y0=Math.max(0,q[1]-3),area=(q[2]-q[0])*(q[3]-y0);return sum(IF,q[0],y0,q[2],q[3])===0&&sum(IE,q[0],y0,q[2],q[3])<=area*0.009}
  var bottom=H-2,top=Math.round(H*(wide?0.8:0.84));
  var found=[];
  sizes.forEach(function(em){
    for(var yb=bottom;yb>=top;yb--){
      for(var j=0;j<xs.length;j++){
        var q=box(em,xs[j],yb);
        if(clear(q)){found.push({em:em,q:q,yb:yb,x:j,busy:0});return}
      }
    }
  });
  var best=null;
  if(found.length){
    var low=Math.max.apply(null,found.map(function(f){return f.yb}));
    best=found.filter(function(f){return f.yb>=low-H*0.012})[0];
    // sit a little above the very edge when there is room
    var lift=Math.round(H*0.008);
    while(lift>0){var q=box(best.em,xs[best.x],best.yb-lift);
      if(clear(q)){best.q=q;break}lift--}
  }else{
    for(var yb=bottom;yb>=Math.round(H*0.9);yb-=2)for(var j=0;j<xs.length;j++){
      var q=box(11,xs[j],yb),area=(q[2]-q[0])*(q[3]-q[1]);
      var score=sum(IE,q[0],q[1],q[2],q[3])/area*0.3+sum(IF,q[0],q[1],q[2],q[3])/area*3+(bottom-yb)/H*8;
      if(!best||score<best.score)best={em:11,q:q,score:score,busy:1};
    }
  }
  var q=best.q,sr=0,sg=0,sb=0,c=0;
  for(y=q[1];y<q[3];y++)for(x=q[0];x<q[2];x++){i=(y*W+x)*4;sr+=d[i];sg+=d[i+1];sb+=d[i+2];c++}
  sr/=c;sg/=c;sb/=c;
  var dark=(0.299*sr+0.587*sg+0.114*sb)<140;
  function mix(v,to,a){return Math.round(v+(to-v)*a)}
  var t=dark?255:0,a=dark?0.86:0.72;
  return {cx:(q[0]+q[2])/2,cy:(q[1]+q[3])/2,em:best.em,
    fill:'rgb('+mix(sr,t,a)+','+mix(sg,t,a)+','+mix(sb,t,a)+')',
    pill:best.busy?'rgba('+Math.round(sr)+','+Math.round(sg)+','+Math.round(sb)+',0.85)':''};
}
if(typeof module!=='undefined')module.exports=mmSpot;

var SPOTS={};
// later years on some designs are redrawn as 2026 in the visitor's browser; the Drive files stay as they are
function mmFix(FI,TEXT){
  var FIX={},DONE={},GL={},queue=[],busy=0,fontsReady=null;
  TEXT.split('\n').forEach(function(line){
    var at=line.indexOf('>');if(at===-1)return;
    var head=line.slice(0,at),body=line.slice(at+1),K=0,m=/@(\d)$/.exec(head);
    if(m){K=+m[1];head=head.slice(0,-2)}
    var mir=null,s=/>(-?\d+),(-?\d+)$/.exec(body);
    if(s){mir=[s[1]/1e4,s[2]/1e4];body=body.slice(0,s.index)}
    var ops=body.split(';').map(parse);
    if(mir)ops=ops.concat(ops.map(function(o){
      var c={};for(var k in o)c[k]=o[k];
      if(c.pts)c.pts=c.pts.map(function(p){return [p[0]+mir[0],p[1]+mir[1]]});else{c.x+=mir[0];c.y+=mir[1]}
      return c;
    }));
    (FIX[head]=FIX[head]||[]).push([K,ops]);
  });
  function parse(t){
    var a=t.split(','),o={m:a[0]},i=5;
    if(o.m==='e'){o.bg=rgb(a[1]);o.pts=a[2].split('/').map(function(p){p=p.split(' ');return [p[0]/1e4,p[1]/1e4]});return o}
    o.x=a[1]/1e4;o.y=a[2]/1e4;o.w=a[3]/1e4;o.h=a[4]/1e4;
    if(o.m==='p'){o.dy=a[5]/1e4;return o}
    if(o.m==='t'){o.ch=a[5];o.font=FI[+a[6]];o.col=a[7];o.bg=rgb(a[8]);i=9}
    else{o.bg=rgb(a[5]);i=6}
    for(;i!==a.length;i++){
      if(a[i]==='n')o.nc=1;else if(a[i].charAt(0)==='T')o.thr=+a[i].slice(1);else if(a[i].charAt(0)==='D')o.dy=a[i].slice(1)/1e4;
    }
    return o;
  }
  function rgb(h){return [parseInt(h.slice(0,2),16),parseInt(h.slice(2,4),16),parseInt(h.slice(4,6),16)]}
  function mk(w,h){var c=document.createElement('canvas');c.width=w;c.height=h;return c}
  function ctx(c){return c.getContext('2d',{willReadFrequently:true})}
  function dist(d,k,bg){var r=d[k]-bg[0],g=d[k+1]-bg[1],b=d[k+2]-bg[2];return Math.sqrt(r*r+g*g+b*b)}
  function css(f,px){var i=f.indexOf(' ');return f.slice(0,i)+' '+px+'px "'+f.slice(i+1)+'"'}
  function glyph(ch,font,col){
    var key=ch+font+col;if(GL[key])return GL[key];
    var c=mk(300,320),g=ctx(c);g.font=css(font,200);g.fillStyle='#'+col;g.textBaseline='alphabetic';g.fillText(ch,60,240);
    var d=g.getImageData(0,0,300,320).data,x0=300,y0=320,x1=0,y1=0,x,y;
    for(y=0;y!==320;y++)for(x=0;x!==300;x++)if(d[(y*300+x)*4+3]>100){if(x0>x)x0=x;if(x>x1)x1=x;if(y0>y)y0=y;if(y>y1)y1=y}
    return GL[key]={c:c,bx:x0,by:y0,bw:x1-x0+1,bh:y1-y0+1};
  }
  function stroke(M,w,h){
    var area=0,edge=0,x,y,i;
    for(y=0;y!==h;y++)for(x=0;x!==w;x++){
      i=y*w+x;if(!M[i])continue;area++;
      if(x===0||!M[i-1])edge++;if(x===w-1||!M[i+1])edge++;if(y===0||!M[i-w])edge++;if(y===h-1||!M[i+w])edge++;
    }
    return edge?2*area/edge:0;
  }
  function morph(A,w,h,erode){
    var B=new Float32Array(w*h),x,y,i,v,n;
    function at(x,y){return x>=0&&y>=0&&w>x&&h>y?A[y*w+x]:0}
    for(y=0;y!==h;y++)for(x=0;x!==w;x++){
      v=A[y*w+x];n=[at(x-1,y),at(x+1,y),at(x,y-1),at(x,y+1)];
      for(i=0;4>i;i++)v=erode?Math.min(v,n[i]):Math.max(v,n[i]);
      B[y*w+x]=v;
    }
    return B;
  }
  // keep only the digit itself (not neighbours or background) before turning it round
  function mainOnly(c,bg,cut){
    var g=ctx(c),w=c.width,h=c.height,id=g.getImageData(0,0,w,h),d=id.data,n=w*h,lab=new Int32Array(n),size=[0],i,k;
    var fg=new Uint8Array(n);for(i=0;i!==n;i++)fg[i]=dist(d,i*4,bg)>=(cut>60?cut:60)?1:0;
    for(i=0;i!==n;i++){
      if(!fg[i]||lab[i])continue;
      var L=size.length,st=[i],count=0;lab[i]=L;
      while(st.length){
        var p=st.pop(),px=p%w,py=(p-px)/w;count++;
        for(var dy=-1;2>dy;dy++)for(var dx=-1;2>dx;dx++){
          var qx=px+dx,qy=py+dy;if(0>qx||0>qy||qx>=w||qy>=h)continue;
          var q=qy*w+qx;if(fg[q]&&!lab[q]){lab[q]=L;st.push(q)}
        }
      }
      size.push(count);
    }
    var max=Math.max.apply(null,size),keep=new Float32Array(n);
    for(i=0;i!==n;i++)keep[i]=lab[i]&&size[lab[i]]>0.5*max?1:0;
    keep=morph(morph(keep,w,h,false),w,h,false);
    for(k=0;k!==n;k++)if(!keep[k])d[k*4+3]=0;
    g.putImageData(id,0,0);
  }
  // col is the digit colour: a shaded background is kept when it is clearly not ink
  function inpaint(g,x,y,w,h,bg,thr,col){
    function clean(d,k){var b=dist(d,k,bg);return (thr||45)>b||(!!col&&dist(d,k,col)>2*b)}
    var id=g.getImageData(x,y-3,w,h+6),d=id.data,p,q,c;
    for(p=0;p!==w;p++){
      var t=(w+p)*4,b=((h+4)*w+p)*4;
      var ct=clean(d,t),cb=clean(d,b),a=[d[t],d[t+1],d[t+2]],z=[d[b],d[b+1],d[b+2]],top=ct?a:(cb&&col?z:bg),bot=cb?z:(ct&&col?a:bg);
      for(q=0;q!==h;q++){
        var k=((q+3)*w+p)*4,f=h>1?q/(h-1):0;
        for(c=0;3>c;c++)d[k+c]=top[c]+(bot[c]-top[c])*f;
        d[k+3]=255;
      }
    }
    g.putImageData(id,x,y-3);
  }
  function erasePoly(g,W,H,o){
    var P=o.pts.map(function(p){return [p[0]*W,p[1]*H]}),xs=P.map(function(p){return p[0]}),ys=P.map(function(p){return p[1]});
    var x=Math.floor(Math.min.apply(null,xs)),y=Math.floor(Math.min.apply(null,ys)),w=Math.ceil(Math.max.apply(null,xs))-x,h=Math.ceil(Math.max.apply(null,ys))-y;
    var c=mk(w,h),m=ctx(c);m.beginPath();P.forEach(function(p,i){if(i)m.lineTo(p[0]-x,p[1]-y);else m.moveTo(p[0]-x,p[1]-y)});m.closePath();m.fill();
    var a=m.getImageData(0,0,w,h).data,id=g.getImageData(x,y,w,h),d=id.data,k,j;
    for(k=0;d.length>k;k+=4){
      if(115>0.299*d[k]+0.587*d[k+1]+0.114*d[k+2])continue;
      var f=a[k+3]/255;for(j=0;3>j;j++)d[k+j]=d[k+j]*(1-f)+o.bg[j]*f;
    }
    g.putImageData(id,x,y);
  }
  function applyOps(g,W,H,ops){
    ops.forEach(function(o){
      if(o.m==='e'){erasePoly(g,W,H,o);return}
      var x=Math.round(o.x*W),y=Math.round(o.y*H),w=Math.round(o.w*W),h=Math.round(o.h*H),e=Math.max(2,Math.round(Math.min(W,H)*0.0022)),saved,sw=0,i;
      if(o.m==='p'){g.drawImage(g.canvas,x,y+Math.round(o.dy*H),w,h,x,y,w,h);return}
      if(o.m==='r'){saved=mk(w+2*e,h+2*e);ctx(saved).drawImage(g.canvas,x-e,y-e,w+2*e,h+2*e,0,0,w+2*e,h+2*e);mainOnly(saved,o.bg,o.thr)}
      if(o.m==='t'){
        var od=g.getImageData(x,y,w,h).data,far=0,M=new Uint8Array(w*h);
        for(i=0;i!==w*h;i++)far=Math.max(far,dist(od,i*4,o.bg));
        for(i=0;i!==w*h;i++)M[i]=dist(od,i*4,o.bg)>far*0.5?1:0;
        sw=stroke(M,w,h);
      }
      var ex=o.m==='t'?1:e;
      if(!(o.m==='t'&&o.nc))inpaint(g,x-ex,y-e,w+2*ex,h+2*e,o.bg,o.thr,o.m==='t'?rgb(o.col):null);
      if(o.m==='r'){g.save();g.translate(x+w/2,y+h/2+Math.round((o.dy||0)*H));g.rotate(Math.PI);g.drawImage(saved,-(w+2*e)/2,-(h+2*e)/2);g.restore()}
      if(o.m!=='t')return;
      // draw the digit four times larger, match its line weight to the old one, then scale down
      var G=glyph(o.ch,o.font,o.col),S=4,tw=(w+6)*S,th=(h+6)*S,c=mk(tw,th),t=ctx(c);
      t.imageSmoothingEnabled=true;t.imageSmoothingQuality='high';t.drawImage(G.c,G.bx,G.by,G.bw,G.bh,3*S,3*S,w*S,h*S);
      var d=t.getImageData(0,0,tw,th).data,n=tw*th,A=new Float32Array(n),N=new Uint8Array(n);
      for(i=0;i!==n;i++){A[i]=d[i*4+3]/255;N[i]=A[i]>0.5?1:0}
      var sn=stroke(N,tw,th),r=(sn-sw*S)/2;
      if(sw>0&&Math.abs(r)>1){
        var erode=r>0,left=Math.min(Math.abs(r),erode?Math.max(0,sn/2-0.6*S):2*S);
        while(left>0.001){var f=Math.min(1,left),B=morph(A,tw,th,erode);for(i=0;i!==n;i++)A[i]=A[i]*(1-f)+B[i]*f;left-=f}
      }
      var col=rgb(o.col),out=mk(w+6,h+6),u=ctx(out),id=u.createImageData(w+6,h+6),od2=id.data,px,py,qx,qy;
      for(py=0;py!==h+6;py++)for(px=0;px!==w+6;px++){
        var sum=0,k=(py*(w+6)+px)*4;
        for(qy=0;qy!==S;qy++)for(qx=0;qx!==S;qx++)sum+=A[(py*S+qy)*tw+px*S+qx];
        od2[k]=col[0];od2[k+1]=col[1];od2[k+2]=col[2];od2[k+3]=Math.round(sum/(S*S)*255);
      }
      u.putImageData(id,0,0);g.drawImage(out,x-3,y-3);
    });
  }
  function turn(src,cw){
    var c=mk(src.height,src.width),g=ctx(c);
    if(cw){g.translate(c.width,0);g.rotate(Math.PI/2)}else{g.translate(0,c.height);g.rotate(-Math.PI/2)}
    g.drawImage(src,0,0);return c;
  }
  function paintFix(img,id){
    var c=mk(img.naturalWidth,img.naturalHeight);ctx(c).drawImage(img,0,0);
    FIX[id].forEach(function(f){
      var K=f[0],t=K?turn(c,K===1):c;
      applyOps(ctx(t),t.width,t.height,f[1]);
      if(K){var back=turn(t,K!==1),g=ctx(c);g.clearRect(0,0,c.width,c.height);g.drawImage(back,0,0);back.width=back.height=t.width=t.height=0}
    });
    return c;
  }
  function fonts(){
    if(!fontsReady)fontsReady=new Promise(function(ok){
      var fams={};FI.forEach(function(f){var i=f.indexOf(' '),n=f.slice(i+1);(fams[n]=fams[n]||[]).push(f.slice(0,i))});
      var l=document.createElement('link');l.rel='stylesheet';
      l.href='https://fonts.googleapis.com/css2?'+Object.keys(fams).map(function(n){return 'family='+n.replace(/ /g,'+')+':wght@'+fams[n].sort().join(';')}).join('&')+'&display=swap';
      l.onload=function(){Promise.all(FI.map(function(f){return document.fonts.load(css(f,100),'0123456789')})).then(ok,ok)};
      l.onerror=function(){fontsReady=null;ok()};
      document.head.appendChild(l);
    });
    return fontsReady;
  }
  function next(){
    while(3>busy&&queue.length){
      busy++;
      (function(job){
        var img=new Image();img.crossOrigin='anonymous';img.referrerPolicy='no-referrer';
        function end(){busy--;next()}
        function fail(e){end();job.no(e)}
        var timer=setTimeout(function(){img.onload=img.onerror=null;fail()},20000);
        img.onerror=function(){clearTimeout(timer);fail()};
        img.onload=function(){clearTimeout(timer);fonts().then(function(){
          try{
            var c=paintFix(img,job.id);
            if(job.out&&c.width>job.out){
              var s=mk(job.out,Math.round(c.height*job.out/c.width)),g=ctx(s);g.imageSmoothingQuality='high';g.drawImage(c,0,0,s.width,s.height);c.width=c.height=0;c=s;
            }
            c.toBlob(function(b){c.width=c.height=0;if(!b){fail();return}end();job.ok(URL.createObjectURL(b))},'image/webp',0.95);
          }catch(e){fail(e)}
        })};
        img.src=job.url;
      })(queue.pop());
    }
  }
  return {
    has:function(id){return !!FIX[id]},
    ids:function(){return Object.keys(FIX)},
    paint:paintFix,fonts:fonts,
    // small pictures are repainted from a larger copy, then scaled down, so the new digits stay sharp
    get:function(id,w){
      var key=id+'|'+(900>w?'s':'l');
      if(!DONE[key])DONE[key]=new Promise(function(ok,no){
        queue.push({id:id,url:'https://lh3.googleusercontent.com/d/'+id+'=w'+(900>w?1200:1800)+'-rw',out:900>w?600:0,ok:ok,no:function(e){delete DONE[key];no(e)}});next();
      });
      return DONE[key];
    }
  };
}
var FIXER=mmFix(["400 Quicksand","400 Crimson Text","400 Roboto","400 Anton","400 Poppins","600 Poppins","400 Lato","400 DM Serif Display","400 Open Sans","400 Bebas Neue","400 Playfair Display","400 Prata","400 EB Garamond","400 Libre Baskerville","700 Lato","700 Montserrat","400 Abril Fatface","400 Tenor Sans","700 Playfair Display","400 Oswald","500 Montserrat","300 Nunito"],"1TF27r-lE549R_w-qcLJDSZRWt0CWBsq5>t,2650,7411,508,583,2,0,424143,ffffff;t,3400,7411,600,583,6,0,424143,ffffff>5008,-5\n1DuL1XVVrg5SlgZGC7WvDQOfGWT-yuoz8>r,3042,7094,150,150,ffffff>5008,6\n1UuzwLF-zHbn42i-lerIyz3MxUpvlvFPX>t,3792,8406,108,133,6,1,f9fafa,ac3436>5016,0\n1UXzRqRHdbnnB_XV5BNOGGIOP51d3LobA>c,4375,8939,208,133,ffffff;t,4375,8894,183,178,6,2,141414,ffffff>5008,0\n1P1tpBveK6vBe6KYqQZAQ1VhTa-cyTdBe>t,3458,8850,108,106,6,11,ffffff,53aee2>5117,0\n1QKg00YrMy4P8WhN30rQ-1d6AIq4l3fVM>t,3800,7839,167,156,6,4,1c1e24,ffffff>4892,0\n1uGLCGjMTzDypn0QasArtQB-rIMSsEfOT>t,3708,8672,150,139,6,5,9a7b3d,181a26>4992,11\n1e3NUEb3aq2TRoiJsy5niCGevsEzF__0W>t,3058,7333,117,139,6,1,060606,ffffff>5009,0\n1wUx_wYxkLJzkPvK4fceJ-jSkn_P5B4EB>t,6100,6950,250,139,6,1,2d2d2d,ffffff\n1biNRb4HpF0Eda5M40YLZQ0aiNX9NjEYs>t,3300,8667,133,133,6,6,373434,ffffff>5000,0\n12An-gsjyx2Ga51Fqx2pnUlcel39ZQ6Dl>t,3058,8950,133,144,6,7,393636,ffffff>5000,0\n17mcRDMvvy_6XY0LpqsekFH-txTBB0mxq>t,3275,8561,125,128,6,6,5f5556,ffffff>5000,0\n1jmpWN-uye9vdxQZ8oRk8kidjA0VMDJTR>t,2933,8528,158,167,6,7,565555,ffffff>5000,5\n1fFbEGTIWcyctv4IH6fyY1Q43DEJ9nenP>t,2900,7617,133,133,6,8,393536,ffffff>5008,0\n1zZkszr0qJY3FYS2VbLpkEjMUlyeQPIUc>t,3433,6867,125,122,6,9,665c5d,ffffff>5000,0\n1kiznfO9E8_dqpoYiSTL7KzpWYM-7BtJX>t,2942,7239,158,167,6,8,373534,ffffff>4991,-6\n1r1wWVAU2tZ7Ab0HIA_37xHfsqrm7HmIk>t,3383,8661,117,144,6,10,2e2e2c,ffffff>5000,0\n1AyYxy0HSLDzqD8APMRkxdcQsJEyLw_XS>t,2883,7350,125,133,6,10,252625,ffffff>4950,0\n1PqFyKUJULIJkDfp-w1uolDG6AHRgIyAO>t,3083,8006,192,206,6,11,7f726c,f1eeec>5000,0\n1Ah3HBIudi3qMCq8G3LCb00x2UfLC9qvz>t,3133,8800,108,128,6,12,322f2f,f7c8c7>5017,0\n1lhnldP7rlyqPkfr3I8bApl36W1Rft6OK>t,3092,7472,133,139,6,13,3e403f,f9f8f8>5000,11\n1WoYhGV9aty9UOAFiZvW7hzAkDkdOws1Y>r,2892,9089,167,133,771019>5075,11\n1Dz3OpTVSMKotrIhkPGco-DGpeYex88g4>r,3167,7106,150,139,282420>4991,0\n1gPtDjp1TXUgU43jsel5l0FiRImwHXWMa>r,2875,8628,158,172,f3f2f2,D-56>5008,11\n1N1pt6O0XZz1y_6d9oPH7xpVAnRm46sMd>r,3167,2494,133,117,7e7e7e>5000,-11\n1sPSfZVx6HUfwJxApJvbyLZF2yJ6nZCwE>r,3042,7161,142,128,851c26>4991,-17\n1ZkqGS29i5Fj8pwcwyVL1maQU0Lru7Rla>r,3017,7389,125,128,fffefc>5008,17\n17u4a1IXWVpXPww1d3_qPigmw_XpGZkWd>r,3108,8806,167,139,0f0f0f>4917,11\n15gOM0dWqbkrlJ3USlvb3GW1edfg9gewo>t,2983,9106,108,111,6,13,9e5224,ebdecd>4992,5\n1_NL2VH5vIT86kaXJtP5o5CHZhYvfh9wH>t,2833,7483,83,83,6,14,654324,f2e6d9>5000,0\n1z_ZA6qE_HHx8nhIJhy442tV-wN0YRVAW>t,2917,8839,100,111,6,14,b57763,feeeeb>5008,-6\n1PNE3JzGomdI_uFKVEnENZND_uaGhL0a7>t,2942,7200,117,117,6,5,927570,e7d9ca>5008,6\n11QhP6Qd6FFhMxnf6VmoDmoy9PXpS6Ykv>r,2958,8894,125,128,a1b6c3>5000,-5\n1gfnEkj8uhu5zAo3WoukQOxTM1ZFVbTTq>r,7883,7792,78,183,91a7ad\n1HP9NQUALMbF-y3Ynbbf-1Sh0Eo-pwWQj>t,2008,9489,133,139,6,3,f4e5c0,2d1b10>5000,0\n1R_RKFxFSMv3x7aF1YISH7tEYUp5YFLno>t,2958,8817,100,111,6,14,f7f8ed,a4c4c4>5000,0\n14Af8-puDDTOW1Br_BMj-QrpqdADO3DjI>r,3667,9617,125,128,385151>4991,5\n1xbBQPGptUAljZzlrSr4XOCDA2GybYG0N>t,3092,6894,125,133,6,6,67452a,c1dde4>5000,0\n1q6cfzeUnJ1nyNw3xVeF6wiSEwbVg1lS2>t,2967,6961,100,106,6,5,422a19,e4ddc5>5016,-22\n1WuuQgGblKxCXTJvNY4ZuETUNaCV1iWM7>r,2867,9206,125,128,f7fafb>5000,0\n1ifwCsvg2aAi90ULvXEvil6uKZilcnoQu>r,2850,6956,108,111,ffffff>4992,0\n1icuChVV1M46VS9GBzjFIQKpXITgdEM7L>r,3083,9183,142,150,000000>5009,-5\n1N2BuMannM9WszFgXV-x8TDBXOL25gn_L>r,2950,8839,117,122,ececea>5008,5\n1lRy9FaQNirvZr9Rna-TU30-sHO5jAR5P>t,2967,7156,117,106,6,14,6d9abf,ffffff>5000,0\n1fOhR8h8U6d8cD4IQHn6kpgsqm-oMKAfO>t,2967,7606,117,122,6,14,be6a6c,fbf8f7>5025,0\n1beRbP5-Hii2sU5ceU4lv3grCFu5tQYX5>t,2850,7567,83,78,6,5,e1868c,ffffff>4983,-11\n1bvurDnMpo3ucD0E5HKtM09jq8j8jj9MQ>r,2883,8711,125,128,f5efec>5009,0\n1TX6c4wWpIF-iPbQGKyg4eSzYGfXozKzz>r,1867,8039,108,106,4b2356>5033,-6\n1Azn8pby_LUzjPvZT9ooGS8JR2YdLKcEd>t,2850,8106,142,111,6,15,274594,f6edb8>5008,-6\n1Pyem5YOnoMA2Dma3ZNbfsPYNLmnEiEDy>r,2950,7394,117,106,ffffff>5000,6\n1f7RLi1aALvZJIu2gbnfF9jgUiBWhK0x9>t,3017,8044,142,122,6,16,ffffff,221d37>4991,-22\n1cRLoKcYba8X2udOMBrda0PKHlBASqU-D>t,3200,8094,92,94,6,11,b79665,f8f9f9>5008,-5\n1C5fQgHniMIew0UBUGcDE2sHynOMjDh92>r,2192,9072,108,111,292a2d>4975,6\n1d-xTA4hHTVTEH5C9JjmgNXGoeWM45_NS>t,2083,9639,100,106,6,3,fcfcfc,2d0d1b>5042,11\n1bKTwOSyror_wj69hhMUklZL1onhWjH__>r,3033,9083,150,133,1c1c1c>5017,-5\n1UpCcYenoq1NHFNCAq4J2GKuMdXS7e4__>r,2075,8911,100,106,ce9b53>4992,0\n1Zgx9gAm-93ANO2WsiARAHcMULWIpoNcv>r,1758,9561,125,117,3b3269>5000,0\n1OnoPUrOYaSLPaxuTqfuV_Si6fRqufYi3>t,2050,9694,100,100,6,5,3f2723,b68655>5025,12\n1PvYfsT9WElEYe3IVuzMNQ1PzEyaYEDlr>r,2133,9756,100,100,cf8049>5000,11\n11VzgYXZkPFfjrhvyXyP5DwXMUwWO6xbE>t,3058,8728,167,161,6,15,232455,f2f3f6>5117,5\n1YDXXq9iKqwjxDqevZwER7KANmstYPvvO>t,2808,8550,117,122,6,5,715752,faf7f1>5009,-6\n1n9acmonabS8TNZxgY_O6gTk7b9GDajCy>r,1850,9528,125,122,212536>4892,-6\n1iQNpg4N-GxnKwbfJkfROH5UeJmrw3gKK>t,2933,8928,133,156,6,12,3a3128,f3e9d4>5159,5\n14lJh24VZ75IfCsU-XexGD_T-xFlKHTCt>r,2817,8578,117,122,a9bdd0>5008,-6\n1phmuQoPuGRRzmtheP8NJjcMRDb_AVQC2>t,2925,9039,108,111,6,13,463a2e,e5ccb0>5025,-17\n1ZeZW3pK4UnZu3FyqxA_Ol0HI_1sMx-Lj>r,3342,8017,608,656,1d1d23;r,8300,8044,608,656,1d1d23;r,2050,9461,108,111,1c1c21;r,7017,9472,108,111,1c1c21\n1tIxpJvJRZkvKVvNaJTi0mjH8hsMd6UlN>r,3000,7822,417,400,171615;r,2142,9522,92,100,b69462>4991,6\n1tgx15i73LGiirMq68RUcgukumsVJclRT>r,3083,7728,433,450,77222c;r,8075,7728,433,450,77222c;r,2100,9161,100,106,a46955;r,7092,9167,100,106,a46955\n1Ssl1jTwvA6rt1WWx2RHGo800k0398XGa>r,3267,8428,608,633,10131c;r,2083,9478,142,156,161a24>5009,5\n1vQShKa8qj1LIMrb96v-5qm6eNxgbuTaX>r,2967,8633,108,111,eae5e1>4991,6\n1zhQMH1ua_ZxTOdiwwe-wD6r107xYVR_8>r,2958,9094,108,117,f9f6f2>5009,6\n1TLP9f_qNc4hsNrLy_CsmyXcAlf_9U1OX>r,2900,8894,108,106,ffffff>5008,17\n1LQkzCe3mGM_w6fzNZvPcCX5XmfrSnrDS>r,2892,9167,117,100,9bcddb>5025,16\n1okeocX4b76rAwnH3i1PGnULLbYgeej0J>r,3425,7806,750,900,323131;r,2342,9444,117,139,242628>4958,6\n1pKx1CsDyKh7QarBaZBIsy8S6LyysrJoI>r,2858,8628,92,89,f4f3f0>4992,5\n1akDfBcR8EI6uxFR2dER76aGwHWqNgvQy>t,3250,8028,142,144,6,11,fdfefe,9ec5e0>4975,5\n1VL_X31XE2W3Ssp9T3T6Fc4Ta8OJXiQZB>r,3058,7083,142,144,f0e8dd>5009,-5\n1yvPRejpDJzyRGhHIA5AC2S1jEIJjCH8L>r,3583,8150,817,850,f3f0ee>5009,6\n199a5xvpblVeRToQQwzEZPLaerlxLv2Me>r,3117,9161,117,106,fdfcf9>5025,6\n1v1i4PO8U0-_BmpnpbCXtwrKThiseQVNB>r,3958,8783,483,528,231f20>5009,-16\n1YfFLsCD9CKEbVZbwjmqBOIO1NSEvdTA->r,3067,9250,125,128,f5f4f2>4991,-11\n1iz9Y4xtYdFvfC3oDCzLbpW34ounVtpml>r,3017,7106,125,133,ffffff>5008,5\n1qLA-9x1DocxrTeFpDIwdiuuGUPdYs3Tm>r,3575,9328,117,117,eef2ee>5008,-6\n1DCPMSk-0GsNEaYI5eFp8IE0q9AUTvjja>r,3042,9406,125,122,ffffff>5025,5\n1jSLHBHhYg0c9IEvVyXfeLwEMFztg6mPP>r,2158,9294,133,139,231f20>4975,17\n11cGF2JMDQea7vUUd8NH_T8pQfcNgkrB4>r,2292,9406,100,139,7e5788>4991,-6\n1T90UXR-B14vrMNykBfjPeLpbKE19LtNa>r,2942,7061,100,106,ffefc5>5025,6\n14kK0NlAiooQH8a-j0qn7C9i1EQ0aEF22>r,2050,9328,108,156,ece9d0>5008,-6\n17oxAO_99aefWy2_6fQFu6T8AKqdUpaOf>r,2267,9278,150,178,c657a1>5000,-22\n1SfdI1XXIGc1v7fBTB3M8wXPVBVVmbf2j>r,3175,7122,142,161,bba963>5008,6\n1StPF8Qps92O3AHXg89xigLJNN76EQ_Lr>r,2108,9544,125,256,937fa9>4850,-16\n13l4HLLCIzm-Rq8hvg9wa_PiYVxJudTp6>t,2808,8211,100,106,6,2,fdfefe,aadaf0>5009,-5\n1DyqzhWgQrfryQO2uS1_43leMsu5Qi2Z->r,6900,9617,100,208,616eb2\n1_AraRwf9and4yejAM-KpH7uamZfbWrsJ>r,3042,7078,117,156,fcb715>5008,-6\n1rN8UjE-kN7bOQMb-4EaCVn0rgKT5Oqiy>t,3067,8944,100,94,6,14,201e1d,faeedc>5008,6\n1axt0N6ZlQNeuG6lQ4GzG07OMrpQunvhH>r,2083,7400,92,89,080926>4975,-6\n1JUcowr4LXjXoqHNxEBl1BI59aIbu9-HP>r,3158,7039,100,100,3c2516>4992,-6\n1ufJhLSViRmgnJ603qRjabRrVLrfrVNoA>t,4567,7139,133,144,6,11,fdfdfd,15161f>1475,5\n19M1lOGU3y1JEj-eJvSED88P9KOKRG_tC>t,2992,8833,117,122,6,17,988462,f4e8d4>5025,6\n1rW2GWKjyUJawF8WLqk-lCWPGL-QYKYuQ>r,2400,9328,100,111,cdbcb6>4992,5\n1ayR3XME9aJ2gofpUw7_Vy2Bq_JsfKR6j>r,3450,9233,108,117,d5d6d8>4992,-5\n18d46Z8-YAvWvJy0yCIHZPBMjZo-m6V6W>r,2858,9317,92,106,d1deec>5100,5\n1K32vNu2iZx8z0kEw30UfZAwuqGtbpf69>r,2892,8572,92,106,061c34>4991,6\n1XuMbRpG6jIPU9fFTcUxWZyC-XSLTmOgS>t,2967,7594,92,111,6,18,fbfcfd,8bafbe>5008,6\n1pjrYBHlplUbbBDMBp_q9vekaGxDKtidT>r,2983,8956,117,128,110500>5009,5\n18-dLdhSPi6LMQAZCn5IaqfjI_20665Ii>r,3067,9483,158,161,1b1d20>5008,-5\n1DwA5KilUmoVel3UFXNCW0uZLr9wJfXqU>r,3325,9061,133,133,fdfdfc>5008,6\n1SgGGYCWngr0vOk3lMLSQk9LFr9xUx3mP>t,1967,9300,108,106,2,14,f0f1ec,5f2840;t,2083,9300,117,106,6,14,f0f1ec,5f2840>5008,-6\n1e_IyTeExxhnvO_o56JCke6zbCwJhLlfx>r,2900,8917,100,100,fffcf8>4992,27\n1NAkU6TieK3asRUEMMaXdHSuYCOhjUXyh>r,2850,7378,100,122,dcd2c2>4992,5\n1a5Bf5BfIu2jAOSBD3eduIzDwE5mYwg-H>r,3733,7067,183,161,feede6>4992,5\n1mMIKS3QKmeFDhOeBwDVtfG-nQyjCLR_S>r,3033,8694,125,133,f7f4f1>4992,-5\n1J3TbS9Yj8u59RUrU17KPCqpvz2eQ9xiE>r,4008,8933,125,128,a3b4c4>5009,6\n1rLfj_NWjmhQ0cl-hXLpivW0Bn6jcE31W>r,1950,9622,133,128,fcdbcc>5008,6\n1SZU9uej4oV2VTC4DhuJSs2MtwpnN4kXX>r,2792,7278,117,117,e2ceb7>5008,-6\n1KhoZ1JXpo9X9XZYrGJ_keHfCtJM2rR8C>r,1717,9589,133,122,f5edf0>5016,5\n1LPXeYSjSeYQPpfsF3qbCG4jD0r8t_yaC>t,2092,9472,100,106,6,11,262626,ffffff>5008,6\n1M3i0wrqFJZCQiaCvTIsjeT5qGERNI8bN>t,4258,9633,117,106,6,5,313131,ffffff>5000,-5\n1khv8_j-65e-aQ7C01xUzr4iJP3O-3cUv>t,3767,9389,92,106,6,19,2f2f2f,ffffff>4975,-6\n1AYvKP5YxWR4lKYANHbjm8bodXnqt2wcl>t,2058,8744,117,117,2,11,39302c,f9f8f3;t,2258,8744,133,117,6,11,39302c,f9f8f3>4992,-5\n1o-Ckuh3NzOV2mw7b2-WuJ0pd56MFmiYt>t,3675,372,108,111,6,2,242424,fbe9b0>4992,6\n18T7l21N0xQ7n_gqXrnJz4T5TDWGwRjf2>t,2892,761,92,94,6,6,1d1d1d,ffffff>4991,6\n1FQqCmJPZ_Bc3iScRZOMW4mdNeXvifiFn>t,3075,7539,75,89,6,11,f4f5f5,0e2b33>4975,-17\n1VAcInniLcPjSRhLRVehKxnoc3FFQHclA>t,2983,1306,100,106,2,14,695654,ffffff;t,3158,1306,108,106,6,14,695654,ffffff>4992,-6\n1RZddbMdI2kh1bzKecfYGc_8uoxvRFvfS>t,2983,6944,100,106,6,8,5676ad,ffffff>5009,-5\n1E64uYNHdHdytLryQ-ikpAi2kjlmmPH7N>t,2983,6689,92,100,2,5,9b8fba,f5f3f7;t,3158,6689,108,100,6,5,9b8fba,f5f3f7>5009,-6\n1HQdk0VMKVN1qdhRVx_B9aXpEl6TVBp12>t,3758,2972,92,100,6,12,ffffff,000000>5000,0\n1ZJCUdeZ7F9bE2cDZcJPbCCfkzdquHnUF>r,4400,1222,133,139,ffffff>4992,6\n1aA_comnMhcA6R9NowLHn99rrAU6wv4HX>r,2533,8956,117,117,ffffff>4942,-6\n1j9K2RR3SLi_dvkgbEnSsXSdTrrAO2F0g>r,3200,3189,108,117,000000>5008,-6\n1Pv0iSU5Tjm4wJgAn5D8tnkSxF8UowBz8>t,2017,9567,125,133,2,1,f7f0f0,752e31;t,2167,9567,83,133,6,1,f7f0f0,752e31>4991,-6\n1xvVUOsLY20hQKr2CPYdt-aa9CQPyQo1v>r,3017,6889,108,106,796d5a>4991,11\n1oYqa3Iwq_Dlts_XfsbR_54H0z2RS1CRg>t,2967,8672,125,117,2,11,b96140,fefbed;t,3142,8672,105,117,6,11,b96140,fefbed>5000,-5\n1_IiR2K99BC7jFpjWCsj0yC4s0f7hbw3F>t,2983,8833,92,111,2,1,efe6db,a87a5e;t,3092,8833,100,89,6,1,efe6db,a87a5e>5000,-5\n1MA07h5jaNJ82nJ8vN31Ng2xiphv7Asrx>t,2808,8961,133,122,2,20,c39433,fefbf4;t,2958,8961,125,122,6,20,c39433,fefbf4>4984,6\n1szWq41tE9uw7enAnbWBSDAEosl9zq6_v>t,2817,9122,92,100,2,1,e2d6bc,181717;t,2942,9122,92,100,6,1,e2d6bc,181717>5016,6\n1sxltD9dPoSZgl_O9U2FDpMumnksoLTfn>t,2942,8894,92,100,2,8,e7a5b4,ffffff;t,3050,8894,92,100,6,8,e7a5b4,ffffff>5008,0\n1I5At0S6u5W-AlMtAPcMWmO49-XVzul6Z>t,2808,9450,117,117,2,4,e489a3,fffdfe;t,2942,9450,117,117,6,4,e489a3,fffdfe>5009,-11\n1axZE008jrzwt-dgxUiBcDblf0JiEszWT>t,3292,9300,92,94,2,20,d6c5b1,5c1315;t,3400,9294,92,100,6,20,d6c5b1,5c1315>4983,-11\n1f5IurHJiYG_ZYdaAgyyGAza8k-uY_0cl>t,3017,7911,125,128,6,4,706464,ffffff>4983,0\n1AQdrDXhHFa7vDsK6_U04fNzIEPYWYVpz>t,3033,8461,83,111,2,11,b32e34,fbf7f9;t,3142,8461,92,89,6,11,b32e34,fbf7f9>4984,0\n1Tn0A_y7G5M0oU0EWq6bsgAUGdq4SUv8U>r,2933,7344,100,100,fdfbef;r,3208,9150,100,100,fbf9ec>4984,0\n1n-fKJyScukSuocKaSRNo3M0Lm8WUDTP3>t,3117,8767,92,100,2,20,f9dec5,000000;t,3208,8767,117,100,6,20,f9dec5,000000>5008,11\n17Puc4C0-6uvyO9gtCY0QYcrJ_8naLR0c>t,1800,9578,92,100,2,11,c6c2b7,101a1a;t,1942,9578,83,94,6,11,c6c2b7,101a1a>4967,0\n15jwKVlhHauRYSd79ckrjM1PQ6UpwtF7Z>t,2742,9450,117,133,2,6,9d6531,faf4eb;t,2950,9450,133,128,6,6,9d6531,faf4eb>5008,0\n11uPfJcGvt6e_tiAHE4h2UP1IIoYXU-hQ>t,2558,8572,383,422,2,11,383e4d,d2d5dc;t,3000,8572,392,417,6,11,383e4d,d2d5dc>5009,0\n1uAE3g7pv2ifUPpCB4rVOM3Thg6e8ziV->t,4025,9289,100,100,2,4,534e49,f7f8f8;t,4142,9289,108,100,6,4,534e49,f7f8f8>5008,0\n1BlqyQhTuyRGRZVHKr8GSfUJHJ91Bjz91>t,3125,7244,125,150,6,10,5071aa,ffffff>5008,-11\n11NjdLkYCGyP3K2rhohsLkoEVS-84NEv0>t,2942,7406,92,106,6,2,e3c46f,006455>5008,0\n1zvCkhUWnQpqzwSzOYWsYqMays8_czi4f>t,1183,6928,117,106,6,4,0d0d0d,d6dbe2>4984,0\n1zvCkhUWnQpqzwSzOYWsYqMays8_czi4f@2>t,9656,3967,72,150,6,2,000000,d4dae1;t,9656,8950,72,150,6,2,000000,dadfe5\n1iJ1Lpc7kVBot71RcTGCdGKYbTf6ISkHP>t,4258,8783,83,89,2,5,78686e,fcf0f0;t,4358,8783,83,89,6,5,78686e,fcf0f0>4950,-11\n1fSe5tHePbK6zDEdmPqmtCpaqrrn7J1CE>t,2900,9378,100,106,2,8,fefcfd,d681a2;t,3008,9378,100,106,6,8,fefcfd,d681a2;t,3308,9578,100,106,2,8,fbf4f6,d47b9d;t,3417,9578,100,106,6,8,fbf4f6,d47b9d>5008,11\n1EUmfbJB7C61qMwfXEaETnTMmWI553Vy6>r,2775,7233,100,106,d9c1ab>5017,-5\n1gw2x_NfM3Yx3t8vLYSoANUKodnFSGR4e>r,2283,9711,100,139,1d1b20>5000,0\n1mGWHM4N20SD8MYcL-NCAL3Ip8GlTVhYP>t,2850,8389,108,122,2,15,000000,ffffff;t,2975,8389,133,117,6,15,000000,ffffff>4983,0\n1Leh7ot7Zb6moZTx266ihwFy7X3f_Im7U>t,3217,8856,100,100,2,20,4a8eb8,fffef9;t,3333,8856,108,100,6,20,4a8eb8,fffef9>5008,0\n17B3BEI0XQ09HCY4CZNEnJYDKYMVXJa6x>t,658,7667,100,100,2,4,fdfefe,c1d6e8;t,783,7672,100,94,6,4,fdfefe,c1d6e8;t,4333,8222,133,133,2,4,feffff,aecbe4;t,4500,8228,133,128,6,4,feffff,aecbe4>5009,0\n1D4eRx-dG4GtQoH452bWiV90FTjVeX6Y3>t,2792,9461,83,94,2,1,82868c,f4f3f5;t,2950,9461,83,94,6,1,82868c,f4f3f5>5008,0\n1beR8TE-3EM7_WGykLOANynVwyl-fg_0B>t,2950,9106,92,100,2,13,7f4721,ffe8ae;t,3108,9106,100,100,6,13,7f4721,ffe8ae>5008,0\n1WNMoXrWgpklmIRQUXs8xDGvLw9KY6GNv>t,1750,9533,108,106,2,5,ffffff,e46038;t,1875,9533,108,106,6,5,ffffff,e46038>4983,-11\n10hAP4AjuqHu74RypE5HTdjHrNsm8Ry4Z>t,3067,9100,125,139,6,7,7f555d,ffffff>5008,0\n10SVOnIeO7Pshua0PLoYTtc5aJD2Ipkh2>t,1558,6783,100,100,6,2,212222,dededd;t,3183,7328,100,106,6,19,232424,eae9e9>4984,0\n10SVOnIeO7Pshua0PLoYTtc5aJD2Ipkh2@1>t,1228,3883,67,150,6,3,ffffff,1d1d1d;t,1228,8867,67,150,6,3,ffffff,1d1d1d\n16ieqfh-bFsm6W_ZAZ3H2DL08G1ddaPwi>t,2900,7344,100,106,6,14,598786,fff3e8>5025,0\n1XjCOn1hfBHIRcMqCuBPM1Zef1-G-Jq77>t,2550,8306,567,617,2,11,feffff,192333;t,3208,8306,650,617,6,11,feffff,192333;t,2817,9561,108,111,2,15,feffff,151d2c;t,2983,9561,133,111,6,15,feffff,151d2c>5008,11\n1fAcxf72NWDp9QroQgdWebS_AIjxDoCM8>t,2900,8744,125,133,2,2,0d57a1,b4d338;t,3125,8744,133,133,6,2,0d57a1,b4d338>5008,0\n1yJDQqOj2ohe9Zuv04XBGJUiW5w-WJ0RA>t,1850,8922,100,111,2,4,f1f2f5,2a396e;t,1958,8928,108,106,6,4,f1f2f5,2a396e;t,4000,9644,83,94,2,6,ebedf3,2b4491;t,4100,9644,83,94,6,6,ebedf3,2b4491>5008,0\n1l5nF7ZltN7fxb8sS87F1dgRTxYs0k6Tu>r,4033,9333,392,378,1e487d>5042,0\n1VQBjG8IX1b-Z9EGUzEfoCrUXRhHe2QYk>t,1942,9611,100,117,2,7,4d5862,deecf9;t,2058,9611,108,117,6,7,4d5862,deecf9>5008,-11\n1SaWBrQ_ZW366fLZ5q3dx1W_ve-BCwrc->t,2750,8589,108,106,2,4,343334,ffffff;t,2875,8589,108,106,6,4,343334,ffffff>5008,0\n1k_kJE78UjwG6uJd7n0-4L4GN12iC7enh>t,2617,8789,742,528,2,20,ffffff,383589;t,3475,8789,733,528,6,20,ffffff,383589>5000,0\n1cSaFo3hsuhDAcIrGZkwxfTx0D0wLW3-t>t,3808,8461,283,450,2,9,ec86ff,0b0e06;t,4142,8461,292,439,6,9,ec86ff,0b0e06>5000,0\n1hdU_fHoU4VNYCarJtLZ0ULosHwPuKceW>t,3808,8144,200,289,2,9,ffffff,022143;t,4042,8144,208,283,6,9,ffffff,022143>5009,17\n1umclr8XxRufS4QzfeN-Q_UL10ITo4_xo>t,2908,8456,108,156,2,3,e8decc,5b5148;t,3058,8456,108,156,6,3,e8decc,5b5148>4950,-6\n1qWR5hiGBwdLOAD_SmC5kXYUiZ3gFA-1u>t,2558,8639,133,139,2,4,748593,ffffff;t,2717,8639,142,139,6,4,748593,ffffff>4984,0\n1GvHb8vy2qSGKnD9IQ3Qn-jdV0XsgDVdz>t,2975,8978,92,122,2,10,534f48,fbd0d5;t,3092,8978,108,94,6,10,534f48,fbd0d5>5008,0\n1HOoepg_kuLddwZbesn2S4h7zYiZxxOxz>t,3108,7906,142,139,2,5,d0cfcf,000000;t,3358,7911,142,133,6,5,d0cfcf,000000>5000,0\n1t6kgd8lRzfQzVdPjzzPERRJSRdwBMDeZ>t,2967,6972,133,128,2,11,fbf3f6,db88a3;t,3108,6972,133,128,6,11,fbf3f6,db88a3;t,7967,6972,133,128,2,11,fbf3f6,b73564;t,8108,6972,133,128,6,11,fbf3f6,b73564\n15WeUsfyYdfV2fKKwcJ_BLc37wbX7kdBs>t,2925,7094,117,117,2,5,e3a1c4,ffffff;t,3067,7094,108,117,6,5,e3a1c4,ffffff>5000,-5\n1IZXh5f3K8t2AIa8LbleqWHm5ZrvEHK-W>t,2567,8950,275,422,2,12,a3926a,30203a;t,2892,8950,300,417,6,12,a3926a,30203a>5000,0\n1SbBCE7DkCsEJLP2a6wFweLjRvtXpyDB9>t,3067,9167,158,172,2,5,c5ab7f,191717;t,3250,9167,175,172,6,5,c5ab7f,191717>5000,0\n1WeE2YY8g35NrJB-LLVFX4ag8z9d_9OAr>t,2875,8606,92,100,6,2,8e707e,ffffff>5058,0\n1Xu70k42j6va1erNKiOnuVDqwiNcQ9raV>t,2900,9594,142,128,2,20,5c4e46,ffffff;t,3067,9589,150,133,6,20,5c4e46,ffffff>4975,-5\n1p1fecp0WVTxmcZVEXIgxkxG8Nik-KmKl>t,4158,7961,117,156,6,9,6c6d6d,ffffff>5009,6\n1hfpTSrIuSWzFE7RAgQcaEriAkDSM6zJl>t,2825,6878,117,117,6,4,715546,ffffff>5000,0\n1m1NkmQoHdYX2ROv_N81GiGKAZ-0minHQ>r,2883,2561,117,128,231f20>5067,0\n1F33hv_TvbwhDwcuxPPo_c8gZx-1SVdN7>t,3067,7711,125,111,6,2,505050,ffffff>4991,6\n1CH8EqBITMTgv37jn1ang-TYrj0kNe-He>t,3217,344,117,117,6,11,bd9955,ffffff>5000,6\n1SRloJ4PyH7GIXUlm3GwGR1A29kUxzRB0>t,2967,8500,108,122,6,2,786c6f,ffffff>4800,-28\n1_AO1nOrfW1U6oXlpe89XMaXiABSHDTph>t,2583,7589,142,128,6,15,fcffff,808150>5109,0\n1_CrZTKjMX3ETZzwSqaS1dlP9G6UADcBV>t,2975,7844,133,111,6,8,fcfdfd,f6afbc>5000,0\n10w0HEjRuWWOeU7Z7Hcez2LsztPzcsvU6>t,3067,472,100,100,6,8,5b8498,ffffff>5175,-5\n1W0WM5G6syVkvY_i2_Ajs-yjglKv_Otuo>t,3350,9128,100,122,6,3,ca464b,ffffff>5042,0\n1-_B4liOtqAD7XqwFfM7IWeJ90_Q9BIAv>t,4358,8800,192,194,6,2,d81137,ffffff>4959,-6\n1r8RL4eDo3RGUYXWngRgiGADVT6oX3S0w>t,3925,6917,150,122,6,15,7b6351,f8eae7>5000,0\n1DV6v2z5gf1KDrl0hugJ9pKB6r5_2P8bq>t,2967,9039,108,111,6,8,fdfafa,e65f6b>4941,5\n1os7uunpa2Og4cM7t8u1pOVSMpCuDn-Ii>t,3533,528,300,278,2,5,ffffff,e51070;t,3825,528,283,272,6,5,ffffff,e51070>4975,5\n1fFoVfV6rUF329v9lKAK4UT45d_VvYWM2>r,7178,9042,83,192,231f20\n1yMoRUJ4Zal_LMneIRJTeKpa3GNFw0CMM>r,7994,8583,172,317,43220f\n1CSu2Zq9XjxolIHuf7voUkyCPqKtYjtA_>t,7789,8258,61,150,2,8,e6a1b1,ffffff;t,7861,8258,61,150,6,8,e6a1b1,ffffff\n1a_AGDW0ZtDXA5BGKIgySEcSCIJflLlzO>t,9372,3242,222,550,6,11,242424,f14440\n1ZpHJVz3Iu9nqCItgOHAWFYcue68K9AOF>t,6956,9342,61,158,2,11,989890,152021;t,7050,9342,61,158,6,11,989890,152021\n1VUyf20CeTp5TqKaseF6zRFXXdeb9Y71f>t,3911,7208,94,217,6,21,fcffff,f6afbc\n10Ug8ULUGY12Pl6706vKYb7GlTGdKZ9KV>t,2300,9400,100,111,6,19,fdfdfd,6d4a83;r,7150,9544,83,122,81548a\n1-iUtXb9UXW_YIP0X9CTNdKe5jVmYCz15>r,1617,9728,150,144,5e71ad\n1ifT9iLHBRz7D-9jEo8PFQKkW4_wi6fPJ>r,2058,9528,192,261,2080a8;r,7100,9539,133,256,2d84af\n1tzlBJ1EAPFeIzTaAvzcu9WUAcm1PVXkD>r,2917,7344,100,100,fcfbee;r,3208,9139,100,100,faf8ea\n1vILvs7XQA9ZCWQSKpUuYFEfBx0VLgu-p>r,3025,7078,100,150,fcb715;r,7225,9578,100,150,e4a713\n18jk0v6pYrWVY9govEUjPdTI0R7qdGMZw>t,2892,7628,133,133,6,8,373334,ffffff\n1_heUKalhkw9uO6xJySWEd3US2LY96mvA>r,3175,7128,142,161,bca965\n14sg22FVO-8H8DdNwI0winKM7Zpt9dpkn>r,2267,9261,150,178,c861a5;r,7150,9617,125,144,d571ad\n1cM_R06_NDIm4Lwb7xA7exWV6SZSBGOLx>t,1283,7794,150,144,2,6,ffffff,000000;t,1458,7794,142,144,6,6,ffffff,000000\n1HYzUkPwiyFYRt9HPXTKsLevpXECEgatL>t,1283,7794,150,144,2,6,ffffff,000000;t,1458,7794,142,144,6,6,ffffff,000000\n1tmXwdnF0FPpTzniNLK0LxorfY9X0nU3O>t,8142,4978,142,150,6,14,ffffff,525353,T110\n14ndbGFKXID_EaBO2mzd-s2SjCm3azUqY>t,1375,8128,67,111,2,17,faf8f7,000000;t,1367,8444,108,111,3,6,faf8f7,000000;t,1367,8750,100,111,4,6,faf8f7,000000;t,1250,9056,108,111,2,6,faf8f7,000000;t,1383,9056,108,111,5,6,faf8f7,000000;t,1217,9350,108,111,2,6,faf8f7,000000;t,1350,9350,108,111,6,6,faf8f7,000000\n1_-Ai6k--qqPUaXrJwFUJeMMKYs54HLjY>t,1375,8128,67,111,2,17,faf8f7,000000;t,1367,8444,108,111,3,6,faf8f7,000000;t,1367,8750,100,111,4,6,faf8f7,000000;t,1250,9056,108,111,2,6,faf8f7,000000;t,1383,9056,108,111,5,6,faf8f7,000000;t,1217,9350,108,111,2,3,faf8f7,000000;t,1350,9350,108,111,6,3,faf8f7,000000\n1jE5tohUq-ffAFBl9Qq1bM7oI46AhAcLB>t,3475,8256,100,139,2,19,ffffff,324164;t,3600,8261,100,133,6,19,ffffff,324164\n1Mkhf_WGY0OOwTjbwTA0GGEmHweljp5Uy>r,6750,5656,350,483,0d2b2f\n1I9LAMCrk_Bv5tebQ54dDSB2566BrFAKx>r,6750,5656,350,483,34373c\n14hT9wKussFv7kwcttSgAROGex8XQVL11>r,4733,9289,175,200,cf5ba2\n1Zd0tZmeQCgOwEyH47UpoWtnkgiywGYaf>t,5806,5258,78,158,6,4,0d0d0d,d6dbe2\n1Zd0tZmeQCgOwEyH47UpoWtnkgiywGYaf@2>t,9417,4300,108,100,6,2,000000,cfd6dc\n1k21W57pHRbYON6Jdp-DZSfVplU3wfDDo@1>t,1442,9461,108,117,6,14,272726,fbe9b0>4991,6\n1N0b8mkt6mwkjunQ8W0zbLF2JtIOBC_P4>t,7897,3843,123,247,2,20,5c4e46,ffffff;t,8041,3832,130,258,6,20,5c4e46,ffffff\n1OR-ZeYW5f0e-yoE5lCyeQpYfnr8kGgiZ>t,6478,4673,72,209,6,9,6c6d6d,ffffff\n1rJQ9KPy15tLIiRhA5jDadyV35Rkgbpz1>t,7561,5746,87,199,6,4,715546,ffffff\n1aLkLlX7nyHdqeRpK4p84F9bdBcApHZoW>t,5533,2492,89,200,6,6,373434,ffffff\n1neh6JHYoWZTw2NyV_8RZzQ50yQlnBYAO>t,7978,8083,83,192,6,6,5f5556,ffffff\n1p2UIeBoVsYF6eSbcUgJl15rIdJv9ft9_>t,7781,6152,96,214,6,8,393536,ffffff\n18plrRFDKGSJBikOD7uyl1ZN9g-yD_L8R>t,5418,8680,119,282,6,8,373534,ffffff\n1yPfRQDzITt7O6BjPmF63ABm7s_wTEq0P>t,3242,8077,95,266,6,10,2e2e2c,ffffff\n1pFEJ_K9JRXYAvmiBgSXAraUFg-CsGAqp>t,7924,7717,137,333,6,11,7f726c,f1eeec\n1oWtn7oFX9rj_XXUIbvps6rLIbPhW-doh>t,7875,6024,87,202,6,13,3e403f,f9f8f8\n1d83hEZXYaY7A4bVD8wZumAmuj04B5Z0N>r,7870,8549,109,203,0f0f0f\n1JHvAWEKFIzHGrZwRg6OZSZmdlQmmWuLw>t,7816,8608,73,167,6,13,9e5224,ebdecd\n1ZmQFrWutaB7RokY9WWw156M0yR6t4MjC>t,7767,5746,65,148,6,14,654324,f2e6d9\n1bwIJ1ZKlUreMU8tgVCewJGA49nEPvNPe>t,7781,8140,65,161,6,14,b57763,feeeeb\n1EnX6-GH5_WSvCBTYcXedd2vDuxq4Mz9u>t,7818,5850,93,207,6,5,927570,e7d9ca\n1H0XHSxd_bdHYBhb-GvZACBlYsehDbhKZ>r,7834,8638,91,212,a1b6c3\n1TrG08AO0H7_cM2xws5e6qC5DNHOaAB4L>r,3020,8389,103,107,91a7ad\n1RGEDh1e_bWW5k5T3MIiPedcESiU2WVLm>t,7851,8303,75,186,6,14,f7f8ed,a4c4c4\n15gXHTkzqVAHMWjzjCPu3caaQevbph7YY>r,7774,9279,98,225,f7fafb\n1QjZk75MM5lI2a1vffWjSTpK_AcoHkK2C>t,7727,8060,83,196,6,5,715752,faf7f1\n1quL1F9bWUYKVlqktVnY4NkcyjVeSI2AI>t,7861,8258,89,233,6,12,3a3128,f3e9d4\n1CDbRRutE3RqaVibIEp-BcWGG8ovxAbuq>r,7710,8060,82,190,a9bdd0\n1kl4bypEbOMzJHO-Tv8S0Dbn8_Vi6OEZr>t,7789,8433,72,167,6,13,463a2e,e5ccb0\n105Wsok1H31d14jvKQUQogRG8q0LxnKsR>r,7817,7933,72,167,eae5e1\n1zNHDzBAWdsDLjGKW9aQkYzFajxnVBy00>r,7806,8533,72,175,f9f6f2\n15YUiptdbb_PLhgc_7qQ5HqggvJ7sq2qQ>r,7792,8227,74,164,ffffff\n1yx_oOJAesHRjWNvorXYbvLf88MCiKgE9>r,7824,8649,89,171,9bcddb\n19M4ELdmrPE6sHDmJuK3ugNJbrkYM2eBh>r,7783,8053,70,152,f4f3f0\n1iy7X3M863w02HLrwmoqTAxQcs4HRLa2E>t,7922,6970,85,191,6,11,fdfefe,9ec5e0\n1zK9iHwzhM3bcaXguuOKaoqRR8NokA95i>r,7862,5393,98,223,f0e8dd\n1I_SYMVrHEj9l-G9tJRBCB1dpF6KoGZB5>r,7893,8748,74,153,fdfcf9\n1rfbDYYmVjuknfJgGNy1gZsgO0LWwUmH7>r,7851,8848,78,179,f5f4f2\n11Zly2j3jxd8Ebcg58qUOZ21mRibmkoYE>r,8176,8982,75,170,eef2ee\n1dPxhy3ZkwSORC6oFyuUgEIe-PFuSfKTd>r,7845,9028,75,167,ffffff\n1hdu56cQRHsXX4gMQ4auuSnhiY-6NY1aS>r,7268,9000,88,208,231f20\n1QOTZ-jt51Mn2Qqrhx1XtjNVYNtYLWLDL>t,7861,8433,67,142,6,14,201e1d,faeedc\n1sBCHwj04FPBo5RxmV5SbffiOMHsesSvr>t,7770,8434,80,189,6,17,988462,f4e8d4\n1KbHWW5b4Eq31IWXlb4XFK-t5JHJBW99y>r,4928,8950,67,167,cdbcb6\n1e5FiiPiCvdcoGKIK8J7dMULKCfWKrcol>r,7628,8883,61,158,d1deec\n1Yuyuv_E7gC3EQctKXblStsYL_rpW6MPU>r,7894,8017,61,158,061c34\n1KQMk5Ap1ZBF7hsoN3XfiUl74h3tiUg-K>r,7794,8700,67,150,fffcf8\n1Tk1BToIhQLxefSQM3WpBKtwFHqx_--VV>r,7689,6126,59,158,dcd2c2\n1ZSeL_FuXca_aZIcOUkm0ysnYX45ia5bY>r,8503,8440,81,187,a3b4c4\n1YChar1ST8HlVGPNSEe1w5SLy-IzwBcih>r,7164,9256,83,176,fcdbcc\n1TbG2HUXDhjD4itq2J2jCuUkuJ_WVX5KB>t,1406,6433,78,175,2,11,39302c,f9f8f3;t,1539,6433,89,175,6,11,39302c,f9f8f3\n1yDmE2owhA1ShUE3lrGmBjqtnSowKhj6c>t,8370,5544,51,137,6,11,f4f5f5,0e2b33\n1f_rI9IyYr3dN_zsqoi2C2PyC6YJ9JTDv>r,7539,9250,78,175,ffffff\n1Ssz3SDSrC0gW_Sez7dVuUyNx3Y-x7KK6>t,7844,8258,83,175,2,11,b96140,fefbed;t,7961,8258,70,175,6,11,b96140,fefbed\n1HJ3xFh0rPQpRlDja0ncTY9KSRb51Q_TY>t,7817,8258,61,167,2,1,efe6db,a87a5e;t,7889,8258,67,133,6,1,efe6db,a87a5e\n1g6NBgFDsJA4sEUD-g0B1CTYYuc8_TT8r>t,7853,8272,52,124,2,20,f9dec5,000000;t,7904,8272,66,124,6,20,f9dec5,000000\n1fznoULrQ2LFMVCbpGF1Uu4slxPc6YqYH>t,9457,8694,80,181,2,4,534e49,f7f8f8;t,9549,8694,86,181,6,4,534e49,f7f8f8\n1xkb8AotdPqdY_pSjxYgFH2j_NSimbUMf>t,7678,5975,67,158,6,14,598786,fff3e8\n19kIWg6j5t9_My3hTIb4XJDCk3B-EAAnx>t,7133,9375,67,175,2,7,4d5862,deecf9;t,7211,9375,72,175,6,7,4d5862,deecf9\n1jKomfOArS_CsBZB_hJzm2uEV7eB6KPGB>t,7646,5758,88,236,6,1,060606,ffffff\n1XX-DesQEHMR_TlI8hbcV3QYtOnSS4n_q>t,7000,9283,72,158,2,5,ffffff,e46038;t,7083,9283,72,158,6,5,ffffff,e46038\n1tFOKcmGYbelF4rWxj-iC9AydIZCIUU9q>t,9112,9199,57,142,2,4,f1f2f5,2d448d;t,9174,9206,62,135,6,4,f1f2f5,2c4288;t,6343,8634,65,166,2,6,ebedf3,242c54;t,6420,8634,65,166,6,6,ebedf3,242c54\n1Du0XzpN_o09a6QaMZEs8gwbXLzzneOcN>r,9149,8833,262,567,1e487d\n1Nh_gx4XfXSz-tYlrKVJaEZdfiZF2rrP4>t,5928,8375,72,158,2,4,343334,ffffff;t,6011,8375,72,158,6,4,343334,ffffff\n1_yBh1QIR4Vgqi2pNKUCc3dostP9xuuZI>t,7172,9275,89,208,6,3,f4e5c0,2d1b10\n1ZmPOTjII4syUA6i_QjrY_qu67hf27Dqk>r,7755,8869,99,178,771019\n1Mx9sgI1OFioscUAZfOZpwfTfCDfAnS3c>r,7939,5258,100,208,282420\n1s-hBpjNdPZ5H1vxUD7W2D1yveK_YXlYH>r,7789,7996,124,304,f3f2f2,D-98\n1vWLIOYxMhTe5OT2_mA6fYT86aCCsdhpc>r,7850,6092,83,192,fffefc\n1RhKVnC0w4rUOdNyCvwZ8U8_iYXWRNuj_>r,7872,5417,100,225,ffffff\n1OIH3q8wAzoUrxTFRqQlYNarLJc6GwH1T>t,8439,6458,72,200,6,1,f9fafa,ac3436\n1LwcTUNWu2UHqhYi08rYYcgPgH00Rup-->t,5942,5691,132,323,6,11,fdfdfd,15161f;t,5941,5693,131,317,6,11,fdfdfd,15161f\n1CO_EKArZLk-MIWioFd5Lc9N1QFLeYni4>r,8133,8717,72,175,d5d6d8\n1lQo1RcIMDMacdMl-lOyzNHIZkMWscn2s>t,7689,8483,89,183,2,20,c39433,fefbf4;t,7789,8483,83,183,6,20,c39433,fefbf4\n1nEXu-u0yQPvypHEEV-YXohQMxmyiU0Wd>t,8000,9025,61,142,2,20,d6c5b1,5c1315;t,8072,9017,61,150,6,20,d6c5b1,5c1315\n1TzaaGUpsvMPyYCrwBF_q0PRsqePklzuZ>t,8114,7370,121,253,6,4,1c1e24,ffffff\n1xz5ZMkSXh0HER9yR9jd4asph0BO2oj97>t,5112,4289,379,976,2,0,424143,ffffff;t,5671,4289,448,976,6,0,424143,ffffff\n1E1gvJJyrze4xXH0WvCE8ZVrRINlo2LSa>r,7922,6072,360,779,171615;r,7191,9179,76,188,b69462\n1awVn_9t9UZoT8iAzYSN7XJ5fB2LNB2px>r,7894,6505,299,702,77222c;r,7188,8690,75,177,a46955\n1pDJq4bX675KnMAgh3mK9esQaJsaXgcCz>r,8126,7196,496,1159,10131c;r,7186,9213,106,264,161a24\n1cCtPPKwAj4YGd6zKcvk3Plin_A3410LQ>r,7981,7352,403,1089,323131;r,7407,9358,64,172,242628\n1Hj6LFBbuBVEuILjG4dsQIXeyDUPB8U8v>t,8543,7422,94,197,6,5,9a7b3d,181a26\n1cpgbsrt9mrBplkdpCt7ml9bjD6DfTShg>r,7256,8916,83,194,292a2d\n11kgo6oECUkAJhcLAi0KBuchPncwOPtUo>r,7889,8668,105,212,1c1c1c\n1p3G6Uv_gUVmzOXNq7kqzgdrk_5UWLpgj>t,7782,8648,77,171,6,15,232455,f2f3f6\n13s5OFVizo9sCa9Jzcvuf4mInk3AAmKhD>r,7870,8599,89,220,110500\n1ujl-PsaAykvqy-oVUWv2Cg76FVbY1jGs>r,7858,8900,99,228,1b1d20\n1Rf7yNSgtn0Xqn2XRl7Lk7kWkzaj7iIBy>r,8056,8617,89,200,fdfdfc\n1oI6qHKj-6AUaF8Slf07mszeEHk_XNWUM>t,7133,9058,72,158,2,14,f0f1ec,5f2840;t,7211,9058,78,158,6,14,f0f1ec,5f2840\n1S2n9Ri2fgd85UJrSJHH677_SP37DcH_B>t,7650,9092,78,200,2,6,9d6531,faf4eb;t,7789,9092,89,192,6,6,9d6531,faf4eb\n1mW8idYcw5ng_pn_fb0hRpToyc72MIBuV>t,7457,8095,265,653,2,11,383e4d,d2d5dc;t,7762,8095,271,645,6,11,383e4d,d2d5dc\n1a-b1TA9EQ3E7QU0UBqf2UKQJePrzRpEF>t,7911,5717,83,225,6,10,5071aa,ffffff\n1Gj0Dlt4P6zSX5VWbmEJgsMxE26n3ZTYJ>t,5600,6833,67,150,2,4,fdfefe,c1d6e8;t,5683,6842,67,142,6,4,fdfefe,c1d6e8;t,5598,6837,66,147,2,4,feffff,aecbe4;t,5680,6843,66,141,6,4,feffff,aecbe4\n1R_VJKknN4-OZ80_dOytwjqNiK0C4LXsc>t,7946,5277,94,224,6,6,67452a,c1dde4\n1_kRQ0uZc9TbRzBDD5ByhXLZRlL4Deqc3>r,7733,5218,81,188,ffffff\n17NrXEH4szZ2rSoRuHeWQeieNggNHQf3W>t,7788,6749,108,186,6,15,274594,f6edb8\n1q73oAyMT6ujQpa1m2P8uFAi3ADy4FwqW>t,7744,7258,67,158,6,2,fdfefe,aadaf0\n1tjkrW915aRzZF_UtcpCjPY17eCR-DL1U>r,7756,5044,92,219,d9c1ab\n1y6jxpNYC1VQCRr3exUCEOh6b3wJQFxHr>t,7711,7500,72,183,2,15,000000,ffffff;t,7794,7500,89,175,6,15,000000,ffffff\n1j_SWdXP1nhq4wwjWAinCLYTbdsOp6O_n>t,7667,9158,56,142,2,1,82868c,f4f3f5;t,7772,9158,56,142,6,1,82868c,f4f3f5\n1enqHtcQz3S1kCmp_tZlARcmfFouNMY86>t,7767,8767,61,150,2,13,7f4721,ffe8ae;t,7872,8767,67,150,6,13,7f4721,ffe8ae\n1BrIoyNj52H6yvJVS8ss8i9FwJ4vszjFQ>t,7800,8258,83,200,2,2,0d57a1,b4d338;t,7950,8258,89,200,6,2,0d57a1,b4d338\n1vFst4M2R18d6unyMeOAiW-1_rq1m5Jxv>t,8428,8083,492,792,2,20,ffffff,383589;t,8997,8083,487,792,6,20,ffffff,383589\n1Xd7nOXG2gKf81oY3hbf8DAqeKlqOI012>t,7972,7258,61,142,6,11,b79665,f8f9f9\n1Lbow9mquy8aq6PsRb52dM1Y7NNhrXtcr>t,7222,9508,67,158,6,3,fcfcfc,2d0d1b\n1A6WChgyzZws2U72S9xB3Da6Rop_D8fTR>t,7806,6250,61,167,6,18,fbfcfd,8bafbe\n1fcAgwY5TonCu1F1_8Xe3orGgLVB8vK1o>r,9230,8143,142,283,feede6\n1zpWzpJEqYb_wzJh4Ivn8RHjwVdl_X7V_>t,7688,9195,72,160,2,4,e489a3,fffdfe;t,7770,9195,72,160,6,4,e489a3,fffdfe\n1io0gYb4lzOfaBe1-xDafq49a28OW5c00>t,7833,6850,83,192,6,4,706464,ffffff\n1UVZHCBBkeKXkLZRSfTU7yD7Y03K0vg3T>t,7830,8468,69,206,2,11,b32e34,fbf7f9;t,7919,8468,76,165,6,11,b32e34,fbf7f9\n1mEW4bg8mkOA4Sg2Wz6qYIEjOfDFo7qLr>t,8718,8719,57,137,2,5,78686e,fcf0f0;t,8787,8719,57,137,6,5,78686e,fcf0f0\n1nmi9BHh3RmMDj5kzQbXWbDTmP1tPJCT_>t,7757,9039,64,154,2,8,fefcfd,d681a2;t,7826,9039,64,154,6,8,fefcfd,d681a2;t,7491,8751,65,153,2,8,fefcfd,d681a2;t,7561,8751,65,153,6,8,fefcfd,d681a2;t,7755,9041,65,153,2,8,fbf4f6,d47b9d;t,7825,9041,65,153,6,8,fbf4f6,d47b9d\n1tqkEzBOQK45eY5hzbzWRfoOpxytmXEP3>t,8972,6675,209,435,2,5,ffffff,e51070;t,9175,6675,197,427,6,5,ffffff,e51070\n1zO7dBQhbyl7gkyW4Avpf5aPQ8qlXTSlQ>t,8128,5367,83,183,6,9,665c5d,ffffff\n1bdxhSP8DWMap3AHXo-NrJeyhuMTgyEdl>r,7333,9001,103,273,c657a1\n1pD6iUGDI-OVT-xv_zFTYArS-kzMZwHLm>r,8015,5314,108,277,bba963\n19qCIoeyWj-m1O6njnZ_rHBa0suz8565v>r,7399,9137,57,178,7e5788\n1MRexWAZCLSabp_-8WSrGFY5TGjNuyM8P>r,7790,5517,66,158,ffefc5\n1WoAF3fGQGG2hQN7wWnHSUeRWiMQLs4C3>r,7222,9275,72,233,ece9d0,T100\n1UffUmBDsyO64LjzKwLsG3HeI-i7E35tY>r,7211,9208,83,383,937fa9\n1TIQf-9zM4gOx-LBGiLJXwihC-uoWudBJ>r,6658,9706,150,139,616eb2\n1OputHZc_Ez0qS5bOlrZNvoudX7s4lhCM>r,7910,5471,91,271,fcb715\n1lm5HU7Nm4UXQJB-UrMLlUx1G3Psz0Bmy>r,7970,8665,65,145,fdfbef;r,7775,5928,69,154,fbf9ec\n1EH6B0ulkzDlf2nx7QdQHr1Z2Lej8a3S5>t,7861,6875,94,208,2,5,d0cfcf,000000;t,8028,6883,94,200,6,5,d0cfcf,000000\n1ZlQtReh8-6LDFPd9twUGErfhP4jq7cxV>t,7850,5661,135,338,6,1,2d2d2d,ffffff\n197L1usrWkr9uSZuh-kmBLwc1oU1nSeur>e,ffffff,4093 8282/4320 8242/4568 8272/4815 8257/4815 8439/4526 8420/4093 8370>5000,0\n1DYBRlhakZgEHijGBZqlWZESG9YsKOlLG>p,2858,9600,217,111,117;t,2867,9606,86,78,2,12,2d2323,ee583e,n;t,2967,9572,86,111,6,12,2d2323,ee583e,n>5000,0\n13JE1OnqW6cCF1tmhIb8Jxfzt36x_yG3i>e,ffffff,8540 7394/8715 7339/8905 7380/9096 7360/9096 7613/8874 7585/8540 7517\n1jSTcXpC7d-tp4MzBL56rli_uDF_vSIui>p,7678,9450,144,167,175;t,7689,9458,52,117,2,12,2d2323,ee583e,n;t,7760,9408,52,167,6,12,2d2323,ee583e,n");
// run fn when the element comes near the screen
function near(el,fn){
  if(!('IntersectionObserver' in window)){fn();return}
  var io=new IntersectionObserver(function(es){if(es.some(function(e){return e.isIntersecting})){io.disconnect();fn()}},{rootMargin:'600px'});
  io.observe(el);
}
// a template picture: cropped from the file, other vendor's address painted over, our website inside the design
function frame(it,w,eager){
  var box=document.createElement('span');box.className='fx';
  var fr=make(box,'span','fr');
  var own=mine(it.id),cut=own&&it.id.split('|')[1];if(cut)cut=cut.split(',').map(Number);
  var guessWide=/-\d|\*/.test(it.label)||it.flag==='*';
  fr.style.aspectRatio=cut?cut[2]+'/'+cut[3]:(it.flag==='*'?'2/3':(guessWide?'3/2':'1/3'));
  var im=document.createElement('img');
  var fix=!own&&FIXER.has(it.id);
  if(!eager&&!fix)im.loading='lazy';
  im.decoding='async';im.referrerPolicy='no-referrer';im.alt='Template '+it.label;
  if(!own)im.crossOrigin='anonymous';
  var tries=0;
  im.onerror=function(){tries++;
    if(!own&&tries===1){im.removeAttribute('crossorigin');im.src=src(it.id,w)}
    else if(!own&&tries===2)im.src=src2(it.id,w);
    else{failed.push(it.label+' ('+it.cat+')');box.dispatchEvent(new CustomEvent('gone'))}};
  im.onload=function(){
    var nw=im.naturalWidth,nh=im.naturalHeight,r=nw/nh,cx=0,cw=nw,kind='2x6';
    [].slice.call(fr.querySelectorAll('canvas,svg')).forEach(function(n){n.remove()});
    if(cut){
      kind=cut[2]>cut[3]?'4x6':'2x6';cw=cut[2];nh=cut[3];
      fr.style.aspectRatio=cw+'/'+nh;
      im.style.width=(cut[4]/cw*100)+'%';im.style.left=(-cut[0]/cw*100)+'%';im.style.top=(-cut[1]/nh*100)+'%';
    }else{
      if(r>1)kind='4x6';
      else if(r>=0.5){if(it.flag==='*')kind='4x6';else{cw=nw/2;if(it.flag==='~')cx=nw/2}}
      fr.style.aspectRatio=cw+'/'+nh;
      im.style.width=(nw/cw*100)+'%';im.style.left=(-cx/cw*100)+'%';
    }
    it.kind=kind;it.ar=cw/nh;it.dim=Math.round(cw)+'x'+Math.round(nh);
    if(!own)website(fr,it,im,cx,cw,nh,kind);
    box.dispatchEvent(new CustomEvent('ready'));
  };
  if(vec(it.id))svgUrl(it.id.slice(4)).then(function(u){im.src=u},function(){im.onerror()});
  else if(fix){
    var alt=im.alt;im.alt='';
    var go=function(){FIXER.get(it.id,w).then(function(u){im.alt=alt;im.src=u},function(){im.alt=alt;im.src=src(it.id,w)})};
    if(eager)go();else near(box,go);
  }
  else im.src=src(it.id,w);
  fr.appendChild(im);
  return box;
}
// the website line goes where the design had a vendor address, otherwise in a quiet band near the bottom
function website(fr,it,im,cx,cw,nh,kind){
  var ps=PATCH[it.id]||[];
  ps.forEach(function(p){erase(fr,im,cx,cw,nh,p)});
  var W=1000,H=W*nh/cw;
  var at=ps.filter(function(p){return p[4]!=='x'}).sort(function(a,b){return b[1]-a[1]})[0];
  if(at){
    var pw=(at[2]-at[0])*10,ph=(at[3]-at[1])*H/100;
    write(fr,W,H,{cx:(at[0]+at[2])*5,cy:(at[1]+at[3])*H/200,em:Math.min(ph*0.84,pw/10.1),fill:at[4]==='l'?'#fff':'#1d1a16'});
    return;
  }
  var s=SPOTS[it.id];
  if(!s){
    var aw=kind==='4x6'?600:300,ah=Math.round(nh*aw/cw);
    try{
      var c=document.createElement('canvas');c.width=aw;c.height=ah;
      var g=c.getContext('2d',{willReadFrequently:true});g.drawImage(im,cx,0,cw,nh,0,0,aw,ah);
      var f=mmSpot(g.getImageData(0,0,aw,ah).data,aw,ah);
      s={cx:f.cx/aw,cy:f.cy/ah,em:f.em/aw,fill:f.fill,pill:f.pill};
      SPOTS[it.id]=s;
    }catch(e){s={cx:0.5,cy:kind==='4x6'?0.96:0.982,em:kind==='4x6'?0.024:0.046,fill:'#1d1a16',pill:'rgba(255,255,255,0.85)'}}
  }
  write(fr,W,H,{cx:s.cx*W,cy:s.cy*H,em:s.em*W,fill:s.fill,pill:s.pill});
}
// vector text over the picture, so it stays sharp when zoomed
function write(fr,W,H,s){
  var NS='http://www.w3.org/2000/svg';
  function node(tag,a,p){var e=document.createElementNS(NS,tag);for(var k in a)e.setAttribute(k,a[k]);p.appendChild(e);return e}
  var sv=node('svg',{'class':'st',viewBox:'0 0 '+W+' '+H,preserveAspectRatio:'none'},fr);
  var tw=s.em*9.95;
  if(s.pill)node('rect',{x:s.cx-tw/2-s.em*0.5,y:s.cy-s.em*0.75,width:tw+s.em,height:s.em*1.5,rx:s.em*0.75,fill:s.pill},sv);
  node('text',{x:s.cx,y:s.cy+s.em*0.35,'text-anchor':'middle','font-size':s.em,textLength:tw,lengthAdjust:'spacingAndGlyphs',fill:s.fill},sv).textContent=SITE;
}
// p = [left%, top%, right%, bottom%, 'l' light text | 'd' dark text | 'x' erase only, optional colour]
function erase(fr,im,cx,cw,nh,p){
  var x=cx+cw*p[0]/100,y=nh*p[1]/100,sw=cw*(p[2]-p[0])/100,sh=nh*(p[3]-p[1])/100;
  var W=Math.round((p[2]-p[0])*6)||1,H=Math.max(1,Math.round(W*sh/sw));
  var c=document.createElement('canvas');c.width=W;c.height=H;
  c.style.left=p[0]+'%';c.style.top=p[1]+'%';c.style.width=(p[2]-p[0])+'%';c.style.height=(p[3]-p[1])+'%';
  var g=c.getContext('2d');
  if(p[5]){g.fillStyle=p[5];g.fillRect(0,0,W,H)}
  else{
    g.drawImage(im,x,Math.max(0,y-3),sw,2,0,0,W,H);
    var below=Math.min(nh-2,y+sh+1),n=12;
    for(var i=0;i<n;i++){g.globalAlpha=(i+1)/n;g.drawImage(im,x,below,sw,2,0,i*H/n,W,H/n+1)}
    g.globalAlpha=1;
  }
  fr.appendChild(c);
}
var main=$('mm-main'),nav=make(main,'nav','cats');nav.setAttribute('aria-label','Event type');
var views={};
cats.forEach(function(c){
  var a=make(nav,'a','cat',c.name);a.href='#'+c.slug;
  views[c.slug]={cat:c,el:null};
});
var own=make(nav,'button','cat','Custom design');own.type='button';own.onclick=function(){openCustom()};
var foot=make(main,'div','foot');
foot.innerHTML='Not sure which one? Text your template number to <a href="sms:'+PHONE+'">(943) 255-2632</a><br>or email <a href="mailto:'+MAIL+'">'+MAIL+'</a>';
function build(v){
  var c=v.cat,s=document.createElement('section');s.hidden=true;
  var back=make(s,'a','back','← All categories');back.href='#categories';
  make(s,'h2','',c.name);
  make(s,'p','intro','2x6 is standard. 4x6 is an upgrade. Tap to enlarge.');
  var bar=make(s,'div','tools');
  var vb=make(bar,'button','vbtn',grid?'Large view':'See all');vb.type='button';vb.onclick=function(){setGrid(!grid)};
  var jf=make(bar,'form','jump');jf.noValidate=true;
  var ji=document.createElement('input');ji.type='text';ji.inputMode='numeric';ji.placeholder='Template #';ji.maxLength=12;ji.setAttribute('aria-label','Go to template number');jf.appendChild(ji);
  var jb=make(jf,'button','','Go');jb.type='submit';
  var msg=make(s,'p','nomatch','');msg.hidden=true;msg.setAttribute('role','status');
  jf.onsubmit=function(e){e.preventDefault();ji.blur();jump(ji.value,v,msg)};
  var list=make(s,'div','list');
  var tiles=[];
  c.groups.forEach(function(g){
    var d=document.createElement('div');d.className='design';d.ord=tiles.length;tiles.push(d);
    g.forEach(function(it){
      var b=make(d,'button','card');b.type='button';b.item=it;
      var top=make(b,'span','top');
      make(top,'span','',it.label);var up=make(top,'span','up');
      var f=frame(it,600);
      function set(kind){
        var wide=kind==='4x6';
        b.classList.toggle('wide',wide);
        b.style.order=wide?2:1;up.textContent=wide?' · 4x6 upgrade':'';
        b.setAttribute('aria-label','Template '+it.label+(wide?', 4x6 upgrade':', 2x6 strip'));
      }
      set(it.flag==='*'||/-\d/.test(it.label)?'4x6':'2x6');
      f.addEventListener('ready',function(){set(it.kind)});
      f.addEventListener('gone',function(){b.remove();if(!d.children.length){d.remove();tiles.splice(tiles.indexOf(d),1)}});
      b.appendChild(f);
      b.onclick=function(){openZoom(c,b)};
    });
  });
  // each design goes to the shortest column so far (height in column widths)
  function tall(d){return [].slice.call(d.children).reduce(function(h,b){var it=b.item,kind=it.kind||(it.flag==='*'||/-\d/.test(it.label)?'4x6':'2x6');return h+(it.flag==='*'?1.5:kind==='4x6'?0.67:3)+0.3},0)}
  v.lay=function(){
    var n=columns();if(list.n===n)return;list.n=n;
    list.textContent='';
    var cols=[],h=[];
    for(var i=0;i<n;i++){cols.push(make(list,'div','col'));h.push(0)}
    tiles.forEach(function(d){var k=h.indexOf(Math.min.apply(null,h));cols[k].appendChild(d);h[k]+=tall(d)});
  };
  v.lay();
  main.insertBefore(s,foot);v.el=s;
}
function columns(){var w=window.innerWidth;return grid?(w<720?5:w<1040?8:10):(w<720?3:w<1040?5:7)}
function ordered(sec){return [].slice.call(sec.querySelectorAll('.design')).sort(function(a,b){return a.ord-b.ord})}
function parts(d){return [].slice.call(d.children).sort(function(a,b){return (+a.style.order)-(+b.style.order)})}
function cardsOf(sec){return ordered(sec).reduce(function(all,d){return all.concat(parts(d))},[])}
function relay(){Object.keys(views).forEach(function(k){var v=views[k];if(v.el&&!v.el.hidden)v.lay()})}
addEventListener('resize',relay);
function closeAll(){['mm-zoom','mm-pick','mm-custom'].forEach(function(i){var d=$(i);if(d.open)d.close()})}
// browsing long lists: small "see all" view, jump to a number, back to top
var grid=false,pending=null;
function norm(x){return String(x).toLowerCase().replace(/template|[^a-z0-9-]/g,'').replace(/^([a-z]*)0+(?=\d)/,'$1')}
function findCard(sec,q){
  var cards=cardsOf(sec);
  function by(t){return cards.filter(function(b){return t(norm(b.item.label))})[0]}
  return by(function(l){return l===q})||by(function(l){return l.replace(/^[a-z]+/,'')===q})||by(function(l){return l.indexOf(q+'-')===0});
}
function goTo(card){
  var t=card.offsetParent?card:[].slice.call(card.parentNode.children).filter(function(b){return b.offsetParent})[0]||card;
  function go(){t.scrollIntoView({block:'center',behavior:'instant'})}
  go();setTimeout(go,600);
  t.classList.add('hit');setTimeout(function(){t.classList.remove('hit')},3500);
}
function jump(value,v,msg){
  var q=norm(value);msg.hidden=true;if(!q)return;
  var card=findCard(v.el,q);if(card){goTo(card);return}
  var other=cats.filter(function(c){return c.groups.some(function(g){return g.some(function(it){return norm(it.label)===q})})})[0];
  if(other){pending=q;location.hash=other.slug;return}
  msg.textContent='No template '+value.trim()+' found';msg.hidden=false;
}
function setGrid(on){
  var open=main.querySelector('section:not([hidden])');
  var keep=window.scrollY>250&&open&&ordered(open).filter(function(d){return d.getBoundingClientRect().bottom>90})[0];
  grid=on;main.classList.toggle('grid',on);relay();
  [].slice.call(main.querySelectorAll('.vbtn')).forEach(function(b){b.textContent=on?'Large view':'See all'});
  if(keep)keep.scrollIntoView({block:'start',behavior:'instant'});
}
var totop=make(main.parentNode,'button','totop','↑ Top');totop.type='button';totop.hidden=true;
totop.onclick=function(){window.scrollTo({top:0,behavior:'smooth'})};
addEventListener('scroll',function(){totop.hidden=window.scrollY<700},{passive:true});
var checkBox=null;
function show(){
  closeAll();
  var h=location.hash.slice(1);
  if(checkBox){checkBox.remove();checkBox=null}
  if(sheetBox){sheetBox.remove();sheetBox=null}
  var sh=/^sheet-([a-z0-9]+)-(\d+)$/.exec(h);if(sh)sheet(sh[1],+sh[2]);
  var chk=/^(check|see)-(.+)$/.exec(decodeURIComponent(h));
  var v=views[h];
  if(v&&!v.el)build(v);
  Object.keys(views).forEach(function(k){if(views[k].el)views[k].el.hidden=views[k]!==v});
  relay();
  nav.hidden=!!v||!!chk;foot.hidden=!!chk;
  $('mm-lead').hidden=!!v||!!chk;
  if(chk)check(chk[1],chk[2]);
  window.scrollTo(0,0);
  if(pending&&v){var found=findCard(v.el,pending);pending=null;if(found)setTimeout(function(){goTo(found)},80)}
}
// owner's proofing views: #check-slug shows the lower part of every picture; #see-label,label shows chosen ones large with a ruler
function proof(cellBox,it,W,from,ruler,done){
  var cell=make(cellBox,'div','cc');cell.style.width=(W+(ruler?34:6))+'px';
  var cap=make(cell,'b','',it.label);
  var win=make(cell,'span','cut');win.style.width=(W+(ruler?28:0))+'px';
  var f=frame(it,600,true);f.style.width=W+'px';f.style.margin=ruler?'0 0 0 28px':'0';
  var sc=make(win,'span','sc');sc.appendChild(f);
  f.addEventListener('ready',function(){
    var h=W/it.ar,cutFrom=it.ar>1||it.flag==='*'?0:from;
    cap.textContent=it.label+' '+it.kind;
    win.style.height=Math.round(h*(1-cutFrom))+'px';sc.style.marginTop=(-Math.round(h*cutFrom))+'px';
    if(ruler)for(var p=Math.ceil(cutFrom*20)*5;p<=100;p+=5){var t=make(sc,'i','tick',String(p));t.style.top=(h*p/100)+'px'}
    done(true);
  },{once:true});
  f.addEventListener('gone',function(){cap.textContent=it.label+' FAILED';done(false)});
}
function check(mode,arg){
  checkBox=make(main,'div','check');
  var sum=make(checkBox,'p','sum','');var grid=make(checkBox,'div','cg');var total=0,done=0,bad=0;
  function fin(ok){done++;if(!ok)bad++;sum.textContent=done+'/'+total+' loaded, '+bad+' failed'}
  var want=arg.split(',');
  cats.forEach(function(c){
    c.groups.forEach(function(g){g.forEach(function(it){
      if(mode==='check'){if(want.indexOf(c.slug)<0)return;total++;proof(grid,it,190,0.55,false,fin)}
      else{if(want.indexOf(it.label)<0&&want.indexOf(c.slug+':'+it.label)<0)return;total++;proof(grid,it,260,0.5,true,fin)}
    })});
  });
}
// owner's proofing view: #sheet-slug-page shows 28 pictures at once (lower part of strips)
var sheetBox=null;
function sheet(slug,pg){
  var c=cats.filter(function(x){return x.slug===slug})[0];if(!c)return;
  var all=c.groups.reduce(function(a,g){return a.concat(g)},[]).slice((pg-1)*28,pg*28);
  sheetBox=make(document.body,'div','');sheetBox.style.cssText='position:fixed;inset:0;z-index:2147483647;background:#777;display:flex;flex-wrap:wrap;align-content:flex-start;gap:4px;padding:4px;overflow:hidden';
  all.forEach(function(it){
    var cell=make(sheetBox,'div','');cell.style.cssText='width:212px;height:218px;overflow:hidden;background:#fff;position:relative';
    var f=frame(it,600,true);f.style.cssText='display:block;width:212px;margin:0';cell.appendChild(f);
    var tag=make(cell,'b','',it.label);tag.style.cssText='position:absolute;left:0;top:0;background:#000;color:#fff;font:700 13px sans-serif;padding:1px 4px';
    f.addEventListener('ready',function(){var h=212/it.ar;if(h>218)f.style.marginTop=(218-h)+'px'});
  });
}
var chosen=null;
function openPick(it){
  chosen=it;
  var m=$('mm-mine');m.textContent='';
  var f=frame(it,1200,true);m.appendChild(f);
  f.addEventListener('ready',function(){fit(f,Math.min(m.clientWidth,480),window.innerHeight*0.38);links()});
  $('mm-msg').textContent='Template '+it.label;
  links();$('mm-pick').showModal();$('mm-pick').scrollTop=0;
}
function fit(f,maxW,maxH){
  var ar=+f.dataset.ar||0,it=f.item;
  var fr=f.querySelector('.fr');var p=fr.style.aspectRatio.split('/');ar=parseFloat(p[0])/parseFloat(p[1]||1);
  f.style.width=Math.max(60,Math.floor(Math.min(maxW,maxH*ar)))+'px';
}
function niceDate(d){return /^\d{4}-\d\d-\d\d$/.test(d)?new Date(d+'T12:00').toLocaleDateString('en-US',{month:'long',day:'numeric',year:'numeric'}):d}
var ios=/iPad|iPhone|iPod/.test(navigator.userAgent);
function smsHref(body){return 'sms:'+PHONE+(ios?'&':'?')+'body='+encodeURIComponent(body)}
function mailHref(subj,body){return 'mailto:'+MAIL+'?subject='+encodeURIComponent(subj)+'&body='+encodeURIComponent(body)}
function links(){
  if(!chosen)return;
  var name=$('mm-name').value.trim(),d=$('mm-date').value,who=$('mm-who').value.trim(),words=$('mm-words').value.trim();
  var kind=chosen.kind||'2x6';
  // some numbers repeat between lists; name the list only then
  var shared=cats.filter(function(c){return c.groups.some(function(g){return g.some(function(it){return it.label===chosen.label})})}).length>1;
  var list=shared&&chosen.cat?chosen.cat:'';
  var body='Hi SI Photo Booth! This is '+(name||'(your name)')+'. For my event on '+(niceDate(d)||'(event date)')+' I choose template '+chosen.label+' ('+(list?list+', ':'')+(kind==='4x6'?'4x6 upgrade':'2x6 strip')+').'
    +(who?'\nNames on design: '+who:'')+(words?'\nWording: '+words:'');
  $('mm-sms').href=smsHref(body);
  $('mm-mail').href=mailHref('My template pick: '+chosen.label+(list?' ('+list+')':''),body);
}
['mm-name','mm-who','mm-words','mm-date'].forEach(function(i){$(i).addEventListener('input',links);$(i).addEventListener('change',links)});
$('mm-backd').onclick=function(){$('mm-pick').close()};
var zoom=$('mm-zoom'),track=$('mm-track'),deck=[],at=0;
function load(i){
  if(i<0||i>=deck.length)return;
  var sl=track.children[i];if(sl.firstChild)return;
  var f=frame(deck[i],1200,true);sl.appendChild(f);
  f.addEventListener('ready',function(){fit(f,sl.clientWidth-24,sl.clientHeight)});
  f.style.width='60%';
}
function label(){
  $('mm-ztitle').textContent='Template '+deck[at].label;
  $('mm-prev').disabled=at===0;$('mm-next').disabled=at===deck.length-1;
  load(at);load(at+1);load(at-1);load(at+2);
}
function openZoom(c,card){
  var sec=card.closest('section');
  var cards=cardsOf(sec);
  deck=cards.map(function(b){return b.item});at=cards.indexOf(card);
  track.textContent='';deck.forEach(function(){make(track,'div','slide')});
  zoom.showModal();
  track.scrollLeft=at*track.clientWidth;label();
}
function step(by){var i=Math.max(0,Math.min(deck.length-1,at+by));at=i;label();track.scrollTo({left:i*track.clientWidth,behavior:'smooth'})}
var tmr=null;
track.addEventListener('scroll',function(){clearTimeout(tmr);tmr=setTimeout(function(){var i=Math.round(track.scrollLeft/(track.clientWidth||1));if(i!==at&&deck[i]){at=i;label()}},80)});
$('mm-prev').onclick=function(){step(-1)};$('mm-next').onclick=function(){step(1)};
addEventListener('keydown',function(e){if(!zoom.open)return;if(e.key==='ArrowLeft'){e.preventDefault();step(-1)}if(e.key==='ArrowRight'){e.preventDefault();step(1)}});
$('mm-close').onclick=function(){zoom.close()};
$('mm-go').onclick=function(){zoom.close();openPick(deck[at])};
// custom design: drawn at print size (2x6 = 600x1800, 4x6 = 1800x1200), previewed live
const COLORS=[['White','#ffffff'],['Black','#161412'],['Cream','#f3ead9'],['Blush','#f4d6d3'],['Navy','#1f2a44'],['Sage','#c9d5c0']];
const LAYOUT={
  '2x6':{w:600,h:1800,slots:[[40,40,520,390],[40,460,520,390],[40,880,520,390]],text:[40,1295,520,420],site:1760},
  '4x6':{w:1800,h:1200,slots:[[60,45,810,520],[930,45,810,520],[60,595,810,520]],text:[930,595,810,520],site:1165}
};
let cSize='2x6',cColor=0,cLogo=null;
function samplePhoto(g,[x,y,w,h],i){
  g.fillStyle=['#b9a48c','#9aa9a2','#a9989f'][i];g.fillRect(x,y,w,h);
  const r=h*0.13;
  [[0.3,0.56],[0.7,0.56],[0.5,0.48]].forEach(([fx,fy],k)=>{
    const cx=x+w*fx,cy=y+h*fy;
    g.fillStyle=['#efe6da','#e2d5c6','#fbf6ee'][k];
    g.beginPath();g.arc(cx,cy,r,0,Math.PI*2);g.fill();
    g.beginPath();g.arc(cx,y+h,Math.min(r*1.8,y+h-cy-r*1.1),Math.PI,0);g.fill();
  });
  g.fillStyle='#ffffff';g.textAlign='left';g.font='500 '+Math.round(h*0.07)+'px "DM Sans", sans-serif';
  g.fillText('Sample photo',x+h*0.05,y+h*0.11);
}
function fitText(g,text,cx,y,maxW,size,face){
  let s=size;g.textAlign='center';
  do{g.font=face.replace('#',s);s-=2}while(g.measureText(text).width>maxW&&s>16);
  g.fillText(text,cx,y,maxW);
}
function paint(g,size,bg,fields,logo){
  const L=LAYOUT[size],dark=bg==='#161412'||bg==='#1f2a44';
  const ink=dark?'#ffffff':'#1d1a16',acc=dark?'#d9bd8a':'#8a6a39';
  g.textBaseline='alphabetic';
  g.fillStyle=bg;g.fillRect(0,0,L.w,L.h);
  L.slots.forEach((s,i)=>samplePhoto(g,s,i));
  const [x,y,w,h]=L.text,cx=x+w/2;
  let top=y;
  if(logo){
    const k=Math.min(w*0.6/logo.width,h*0.27/logo.height),lw=logo.width*k,lh=logo.height*k;
    g.drawImage(logo,cx-lw/2,top,lw,lh);top+=lh+10;
  }
  const room=y+h-top,big=size==='2x6'?84:104;
  g.fillStyle=ink;fitText(g,fields.who||'Emma & James',cx,top+room*0.34,w,big,'600 #px "Playfair Display", serif');
  if(fields.words){g.fillStyle=acc;fitText(g,fields.words,cx,top+room*0.6,w,Math.round(big*0.62),'500 #px "DM Sans", sans-serif')}
  g.fillStyle=ink;fitText(g,niceDate(fields.date)||'Event date',cx,top+room*0.84,w,Math.round(big*0.55),'400 #px "DM Sans", sans-serif');
  fitText(g,'siphotoboothatl.com',L.w/2,L.site,L.w-60,size==='2x6'?28:32,'500 #px "DM Sans", sans-serif');
}
const cFields=()=>({who:$('mm-cwho').value.trim(),words:$('mm-cwords').value.trim(),date:$('mm-cdate').value});
function drawCustom(){
  const L=LAYOUT[cSize],cv=$('mm-cv');
  if(cv.width!==L.w||cv.height!==L.h){cv.width=L.w;cv.height=L.h}
  cv.className=cSize==='4x6'?'land':'tall';
  paint(cv.getContext('2d'),cSize,COLORS[cColor][1],cFields(),cLogo);
  customLinks();
}
function customLinks(){
  const f=cFields(),name=$('mm-cname').value.trim(),wide=cSize==='4x6';
  const body=`Hi SI Photo Booth! This is ${name||'(your name)'}. I'd like a custom ${wide?'4x6 design (4x6 upgrade)':'2x6 strip design'}.`
    +(f.who?`\nNames on design: ${f.who}`:'')+(f.words?`\nWording: ${f.words}`:'')+(f.date?`\nEvent date: ${niceDate(f.date)}`:'')
    +`\nBackground color: ${COLORS[cColor][0]}`+(cLogo?`\nI have a logo to attach.`:'');
  $('mm-csms').href=smsHref(body);
  $('mm-cmail').href=mailHref(`My custom ${cSize} design`,body);
}
function setSize(v){cSize=v;$('mm-s26').setAttribute('aria-pressed',String(v==='2x6'));$('mm-s46').setAttribute('aria-pressed',String(v==='4x6'));drawCustom()}
function setColor(i){cColor=i;swatches.forEach((b,k)=>b.setAttribute('aria-pressed',String(k===i)));drawCustom()}
const swatches=COLORS.map(([label,hex],i)=>{
  const b=make($('mm-colors'),'button','sw');b.type='button';b.style.background=hex;b.setAttribute('aria-label',label);b.setAttribute('aria-pressed',String(i===0));
  b.onclick=()=>setColor(i);return b;
});
function openCustom(){
  $('mm-custom').showModal();$('mm-custom').scrollTop=0;drawCustom();
  document.fonts?.load('600 40px "Playfair Display"').then(drawCustom,()=>{});
  document.fonts?.load('500 40px "DM Sans"').then(drawCustom,()=>{});
}
$('mm-s26').onclick=()=>setSize('2x6');$('mm-s46').onclick=()=>setSize('4x6');
$('mm-cback').onclick=()=>$('mm-custom').close();
$('mm-pv').onclick=()=>$('mm-pv').classList.toggle('big');
for(const id of ['mm-cwho','mm-cwords','mm-cdate'])$(id).addEventListener('input',drawCustom);
$('mm-cdate').addEventListener('change',drawCustom);
$('mm-cname').addEventListener('input',customLinks);
$('mm-clogo').addEventListener('change',e=>{
  const file=e.target.files&&e.target.files[0];
  if(!file){cLogo=null;drawCustom();return}
  const img=new Image(),url=URL.createObjectURL(file);
  img.onload=()=>{cLogo=img;URL.revokeObjectURL(url);drawCustom()};
  img.onerror=()=>{cLogo=null;URL.revokeObjectURL(url);drawCustom()};
  img.src=url;
});

addEventListener('hashchange',show);
show();
})();
