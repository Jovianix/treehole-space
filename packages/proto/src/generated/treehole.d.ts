import * as $protobuf from "protobufjs";
import Long = require("long");

/** Namespace model. */
export namespace model {

    /**
     * Properties of an EmptyRequest.
     * @deprecated Use model.EmptyRequest.$Properties instead.
     */
    interface IEmptyRequest extends model.EmptyRequest.$Properties {
    }

    /** Represents an EmptyRequest. */
    class EmptyRequest {

        /**
         * Constructs a new EmptyRequest.
         * @param [properties] Properties to set
         */
        constructor(properties?: model.EmptyRequest.$Properties);

        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: Uint8Array[];

        /**
         * Creates a new EmptyRequest instance using the specified properties.
         * @param [properties] Properties to set
         * @returns EmptyRequest instance
         */
        static create(properties: model.EmptyRequest.$Shape): model.EmptyRequest & model.EmptyRequest.$Shape;
        static create(properties?: model.EmptyRequest.$Properties): model.EmptyRequest;

        /**
         * Encodes the specified EmptyRequest message. Does not implicitly {@link model.EmptyRequest.verify|verify} messages.
         * @param message EmptyRequest message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encode(message: model.EmptyRequest.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified EmptyRequest message, length delimited. Does not implicitly {@link model.EmptyRequest.verify|verify} messages.
         * @param message EmptyRequest message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encodeDelimited(message: model.EmptyRequest.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes an EmptyRequest message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns {model.EmptyRequest & model.EmptyRequest.$Shape} EmptyRequest
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): model.EmptyRequest & model.EmptyRequest.$Shape;

        /**
         * Decodes an EmptyRequest message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns {model.EmptyRequest & model.EmptyRequest.$Shape} EmptyRequest
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): model.EmptyRequest & model.EmptyRequest.$Shape;

        /**
         * Verifies an EmptyRequest message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates an EmptyRequest message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns EmptyRequest
         */
        static fromObject(object: { [k: string]: any }): model.EmptyRequest;

        /**
         * Creates a plain object from an EmptyRequest message. Also converts values to other types if specified.
         * @param message EmptyRequest
         * @param [options] Conversion options
         * @returns Plain object
         */
        static toObject(message: model.EmptyRequest, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this EmptyRequest to JSON.
         * @returns JSON object
         */
        toJSON(): { [k: string]: any };

        /**
         * Gets the type url for EmptyRequest
         * @param [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
         * @returns The type url
         */
        static getTypeUrl(prefix?: string): string;
    }

    namespace EmptyRequest {

        /** Properties of an EmptyRequest. */
        interface $Properties {

            /** Unknown fields preserved while decoding when enabled */
            $unknowns?: Uint8Array[];
        }

        /** Shape of an EmptyRequest. */
        type $Shape = model.EmptyRequest.$Properties;
    }

    /** OAuthLoginChannel enum. */
    enum OAuthLoginChannel {

        /** LOGINWITHJACCOUNT value */
        LOGINWITHJACCOUNT = 0,

        /** LOGINWITHSJTUMAIL value */
        LOGINWITHSJTUMAIL = 1
    }

    /** LoginSource enum. */
    enum LoginSource {

        /** LOGINSOURCEIOS value */
        LOGINSOURCEIOS = 0,

        /** LOGINSOURCEANDROID value */
        LOGINSOURCEANDROID = 1,

        /** LOGINSOURCEWEB value */
        LOGINSOURCEWEB = 2
    }

    /** WebSource enum. */
    enum WebSource {

        /** WEBSOURCELOCALHOST value */
        WEBSOURCELOCALHOST = 0,

        /** WEBSOURCEDEVSERVER value */
        WEBSOURCEDEVSERVER = 1,

        /** WEBSOURCEPRODSERVER value */
        WEBSOURCEPRODSERVER = 2
    }

    /**
     * Properties of a OAuthConfigRequest.
     * @deprecated Use model.OAuthConfigRequest.$Properties instead.
     */
    interface IOAuthConfigRequest extends model.OAuthConfigRequest.$Properties {
    }

    /** Represents a OAuthConfigRequest. */
    class OAuthConfigRequest {

        /**
         * Constructs a new OAuthConfigRequest.
         * @param [properties] Properties to set
         */
        constructor(properties?: model.OAuthConfigRequest.$Properties);

        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: Uint8Array[];

        /** OAuthConfigRequest channel. */
        channel: model.OAuthLoginChannel;

        /** OAuthConfigRequest source. */
        source: model.LoginSource;

        /** OAuthConfigRequest account. */
        account: string;

        /**
         * Creates a new OAuthConfigRequest instance using the specified properties.
         * @param [properties] Properties to set
         * @returns OAuthConfigRequest instance
         */
        static create(properties: model.OAuthConfigRequest.$Shape): model.OAuthConfigRequest & model.OAuthConfigRequest.$Shape;
        static create(properties?: model.OAuthConfigRequest.$Properties): model.OAuthConfigRequest;

        /**
         * Encodes the specified OAuthConfigRequest message. Does not implicitly {@link model.OAuthConfigRequest.verify|verify} messages.
         * @param message OAuthConfigRequest message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encode(message: model.OAuthConfigRequest.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified OAuthConfigRequest message, length delimited. Does not implicitly {@link model.OAuthConfigRequest.verify|verify} messages.
         * @param message OAuthConfigRequest message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encodeDelimited(message: model.OAuthConfigRequest.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a OAuthConfigRequest message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns {model.OAuthConfigRequest & model.OAuthConfigRequest.$Shape} OAuthConfigRequest
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): model.OAuthConfigRequest & model.OAuthConfigRequest.$Shape;

        /**
         * Decodes a OAuthConfigRequest message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns {model.OAuthConfigRequest & model.OAuthConfigRequest.$Shape} OAuthConfigRequest
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): model.OAuthConfigRequest & model.OAuthConfigRequest.$Shape;

        /**
         * Verifies a OAuthConfigRequest message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates a OAuthConfigRequest message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns OAuthConfigRequest
         */
        static fromObject(object: { [k: string]: any }): model.OAuthConfigRequest;

        /**
         * Creates a plain object from a OAuthConfigRequest message. Also converts values to other types if specified.
         * @param message OAuthConfigRequest
         * @param [options] Conversion options
         * @returns Plain object
         */
        static toObject(message: model.OAuthConfigRequest, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this OAuthConfigRequest to JSON.
         * @returns JSON object
         */
        toJSON(): { [k: string]: any };

        /**
         * Gets the type url for OAuthConfigRequest
         * @param [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
         * @returns The type url
         */
        static getTypeUrl(prefix?: string): string;
    }

    namespace OAuthConfigRequest {

        /** Properties of a OAuthConfigRequest. */
        interface $Properties {

            /** OAuthConfigRequest channel */
            channel?: (model.OAuthLoginChannel|null);

            /** OAuthConfigRequest source */
            source?: (model.LoginSource|null);

            /** OAuthConfigRequest account */
            account?: (string|null);

            /** Unknown fields preserved while decoding when enabled */
            $unknowns?: Uint8Array[];
        }

        /** Shape of a OAuthConfigRequest. */
        type $Shape = model.OAuthConfigRequest.$Properties;
    }

    /**
     * Properties of a OAuthConfigResponse.
     * @deprecated Use model.OAuthConfigResponse.$Properties instead.
     */
    interface IOAuthConfigResponse extends model.OAuthConfigResponse.$Properties {
    }

    /** Represents a OAuthConfigResponse. */
    class OAuthConfigResponse {

        /**
         * Constructs a new OAuthConfigResponse.
         * @param [properties] Properties to set
         */
        constructor(properties?: model.OAuthConfigResponse.$Properties);

        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: Uint8Array[];

        /** OAuthConfigResponse authorizeUrl. */
        authorizeUrl: string;

        /** OAuthConfigResponse clientId. */
        clientId: string;

        /** OAuthConfigResponse scopes. */
        scopes: string[];

        /**
         * Creates a new OAuthConfigResponse instance using the specified properties.
         * @param [properties] Properties to set
         * @returns OAuthConfigResponse instance
         */
        static create(properties: model.OAuthConfigResponse.$Shape): model.OAuthConfigResponse & model.OAuthConfigResponse.$Shape;
        static create(properties?: model.OAuthConfigResponse.$Properties): model.OAuthConfigResponse;

        /**
         * Encodes the specified OAuthConfigResponse message. Does not implicitly {@link model.OAuthConfigResponse.verify|verify} messages.
         * @param message OAuthConfigResponse message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encode(message: model.OAuthConfigResponse.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified OAuthConfigResponse message, length delimited. Does not implicitly {@link model.OAuthConfigResponse.verify|verify} messages.
         * @param message OAuthConfigResponse message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encodeDelimited(message: model.OAuthConfigResponse.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a OAuthConfigResponse message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns {model.OAuthConfigResponse & model.OAuthConfigResponse.$Shape} OAuthConfigResponse
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): model.OAuthConfigResponse & model.OAuthConfigResponse.$Shape;

        /**
         * Decodes a OAuthConfigResponse message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns {model.OAuthConfigResponse & model.OAuthConfigResponse.$Shape} OAuthConfigResponse
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): model.OAuthConfigResponse & model.OAuthConfigResponse.$Shape;

        /**
         * Verifies a OAuthConfigResponse message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates a OAuthConfigResponse message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns OAuthConfigResponse
         */
        static fromObject(object: { [k: string]: any }): model.OAuthConfigResponse;

        /**
         * Creates a plain object from a OAuthConfigResponse message. Also converts values to other types if specified.
         * @param message OAuthConfigResponse
         * @param [options] Conversion options
         * @returns Plain object
         */
        static toObject(message: model.OAuthConfigResponse, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this OAuthConfigResponse to JSON.
         * @returns JSON object
         */
        toJSON(): { [k: string]: any };

        /**
         * Gets the type url for OAuthConfigResponse
         * @param [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
         * @returns The type url
         */
        static getTypeUrl(prefix?: string): string;
    }

    namespace OAuthConfigResponse {

        /** Properties of a OAuthConfigResponse. */
        interface $Properties {

            /** OAuthConfigResponse authorizeUrl */
            authorizeUrl?: (string|null);

            /** OAuthConfigResponse clientId */
            clientId?: (string|null);

            /** OAuthConfigResponse scopes */
            scopes?: (string[]|null);

            /** Unknown fields preserved while decoding when enabled */
            $unknowns?: Uint8Array[];
        }

        /** Shape of a OAuthConfigResponse. */
        type $Shape = model.OAuthConfigResponse.$Properties;
    }

    /**
     * Properties of a OAuthLoginRequest.
     * @deprecated Use model.OAuthLoginRequest.$Properties instead.
     */
    interface IOAuthLoginRequest extends model.OAuthLoginRequest.$Properties {
    }

    /** Represents a OAuthLoginRequest. */
    class OAuthLoginRequest {

        /**
         * Constructs a new OAuthLoginRequest.
         * @param [properties] Properties to set
         */
        constructor(properties?: model.OAuthLoginRequest.$Properties);

        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: Uint8Array[];

        /** OAuthLoginRequest code. */
        code: string;

        /** OAuthLoginRequest channel. */
        channel: model.OAuthLoginChannel;

        /** OAuthLoginRequest source. */
        source: model.LoginSource;

        /** OAuthLoginRequest webSource. */
        webSource: model.WebSource;

        /** OAuthLoginRequest account. */
        account: string;

        /**
         * Creates a new OAuthLoginRequest instance using the specified properties.
         * @param [properties] Properties to set
         * @returns OAuthLoginRequest instance
         */
        static create(properties: model.OAuthLoginRequest.$Shape): model.OAuthLoginRequest & model.OAuthLoginRequest.$Shape;
        static create(properties?: model.OAuthLoginRequest.$Properties): model.OAuthLoginRequest;

        /**
         * Encodes the specified OAuthLoginRequest message. Does not implicitly {@link model.OAuthLoginRequest.verify|verify} messages.
         * @param message OAuthLoginRequest message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encode(message: model.OAuthLoginRequest.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified OAuthLoginRequest message, length delimited. Does not implicitly {@link model.OAuthLoginRequest.verify|verify} messages.
         * @param message OAuthLoginRequest message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encodeDelimited(message: model.OAuthLoginRequest.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a OAuthLoginRequest message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns {model.OAuthLoginRequest & model.OAuthLoginRequest.$Shape} OAuthLoginRequest
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): model.OAuthLoginRequest & model.OAuthLoginRequest.$Shape;

        /**
         * Decodes a OAuthLoginRequest message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns {model.OAuthLoginRequest & model.OAuthLoginRequest.$Shape} OAuthLoginRequest
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): model.OAuthLoginRequest & model.OAuthLoginRequest.$Shape;

        /**
         * Verifies a OAuthLoginRequest message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates a OAuthLoginRequest message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns OAuthLoginRequest
         */
        static fromObject(object: { [k: string]: any }): model.OAuthLoginRequest;

        /**
         * Creates a plain object from a OAuthLoginRequest message. Also converts values to other types if specified.
         * @param message OAuthLoginRequest
         * @param [options] Conversion options
         * @returns Plain object
         */
        static toObject(message: model.OAuthLoginRequest, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this OAuthLoginRequest to JSON.
         * @returns JSON object
         */
        toJSON(): { [k: string]: any };

        /**
         * Gets the type url for OAuthLoginRequest
         * @param [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
         * @returns The type url
         */
        static getTypeUrl(prefix?: string): string;
    }

    namespace OAuthLoginRequest {

        /** Properties of a OAuthLoginRequest. */
        interface $Properties {

            /** OAuthLoginRequest code */
            code?: (string|null);

            /** OAuthLoginRequest channel */
            channel?: (model.OAuthLoginChannel|null);

            /** OAuthLoginRequest source */
            source?: (model.LoginSource|null);

            /** OAuthLoginRequest webSource */
            webSource?: (model.WebSource|null);

            /** OAuthLoginRequest account */
            account?: (string|null);

            /** Unknown fields preserved while decoding when enabled */
            $unknowns?: Uint8Array[];
        }

        /** Shape of a OAuthLoginRequest. */
        type $Shape = model.OAuthLoginRequest.$Properties;
    }

    /**
     * Properties of a OAuthLoginResponse.
     * @deprecated Use model.OAuthLoginResponse.$Properties instead.
     */
    interface IOAuthLoginResponse extends model.OAuthLoginResponse.$Properties {
    }

    /** Represents a OAuthLoginResponse. */
    class OAuthLoginResponse {

        /**
         * Constructs a new OAuthLoginResponse.
         * @param [properties] Properties to set
         */
        constructor(properties?: model.OAuthLoginResponse.$Properties);

        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: Uint8Array[];

        /** OAuthLoginResponse token. */
        token: string;

        /**
         * Creates a new OAuthLoginResponse instance using the specified properties.
         * @param [properties] Properties to set
         * @returns OAuthLoginResponse instance
         */
        static create(properties: model.OAuthLoginResponse.$Shape): model.OAuthLoginResponse & model.OAuthLoginResponse.$Shape;
        static create(properties?: model.OAuthLoginResponse.$Properties): model.OAuthLoginResponse;

        /**
         * Encodes the specified OAuthLoginResponse message. Does not implicitly {@link model.OAuthLoginResponse.verify|verify} messages.
         * @param message OAuthLoginResponse message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encode(message: model.OAuthLoginResponse.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified OAuthLoginResponse message, length delimited. Does not implicitly {@link model.OAuthLoginResponse.verify|verify} messages.
         * @param message OAuthLoginResponse message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encodeDelimited(message: model.OAuthLoginResponse.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a OAuthLoginResponse message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns {model.OAuthLoginResponse & model.OAuthLoginResponse.$Shape} OAuthLoginResponse
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): model.OAuthLoginResponse & model.OAuthLoginResponse.$Shape;

        /**
         * Decodes a OAuthLoginResponse message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns {model.OAuthLoginResponse & model.OAuthLoginResponse.$Shape} OAuthLoginResponse
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): model.OAuthLoginResponse & model.OAuthLoginResponse.$Shape;

        /**
         * Verifies a OAuthLoginResponse message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates a OAuthLoginResponse message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns OAuthLoginResponse
         */
        static fromObject(object: { [k: string]: any }): model.OAuthLoginResponse;

        /**
         * Creates a plain object from a OAuthLoginResponse message. Also converts values to other types if specified.
         * @param message OAuthLoginResponse
         * @param [options] Conversion options
         * @returns Plain object
         */
        static toObject(message: model.OAuthLoginResponse, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this OAuthLoginResponse to JSON.
         * @returns JSON object
         */
        toJSON(): { [k: string]: any };

        /**
         * Gets the type url for OAuthLoginResponse
         * @param [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
         * @returns The type url
         */
        static getTypeUrl(prefix?: string): string;
    }

    namespace OAuthLoginResponse {

        /** Properties of a OAuthLoginResponse. */
        interface $Properties {

            /** OAuthLoginResponse token */
            token?: (string|null);

            /** Unknown fields preserved while decoding when enabled */
            $unknowns?: Uint8Array[];
        }

        /** Shape of a OAuthLoginResponse. */
        type $Shape = model.OAuthLoginResponse.$Properties;
    }

    /** Represents a TreeHole */
    class TreeHole extends $protobuf.rpc.Service {

        /**
         * Constructs a new TreeHole service.
         * @param rpcImpl RPC implementation
         * @param [requestDelimited=false] Whether requests are length-delimited
         * @param [responseDelimited=false] Whether responses are length-delimited
         */
        constructor(rpcImpl: $protobuf.RPCImpl, requestDelimited?: boolean, responseDelimited?: boolean);

        /**
         * Creates new TreeHole service using the specified rpc implementation.
         * @param rpcImpl RPC implementation
         * @param [requestDelimited=false] Whether requests are length-delimited
         * @param [responseDelimited=false] Whether responses are length-delimited
         * @returns RPC service. Useful where requests and/or responses are streamed.
         */
        static create(rpcImpl: $protobuf.RPCImpl, requestDelimited?: boolean, responseDelimited?: boolean): TreeHole;

        /** Calls Ping. */
        ping: model.TreeHole.Ping;

        /** Calls GetOAuthConfig. */
        getOAuthConfig: model.TreeHole.GetOAuthConfig;

        /** Calls OAuthLogin. */
        oAuthLogin: model.TreeHole.OAuthLogin;
    }

    namespace TreeHole {

        /**
         * Callback as used by {@link model.TreeHole#ping}.
         * @param error Error, if any
         * @param [response] EmptyRequest
         */
        type PingCallback = (error: (Error|null), response?: model.EmptyRequest) => void;

        /** Calls Ping. */
        type Ping = {
          (request: model.IEmptyRequest, callback: model.TreeHole.PingCallback): void;
          (request: model.IEmptyRequest): Promise<model.EmptyRequest>;
          readonly name: "Ping";
          readonly path: "/model.TreeHole/Ping";
          readonly requestType: "EmptyRequest";
          readonly responseType: "EmptyRequest";
          readonly requestStream: undefined;
          readonly responseStream: undefined;
        };

        /**
         * Callback as used by {@link model.TreeHole#getOAuthConfig}.
         * @param error Error, if any
         * @param [response] OAuthConfigResponse
         */
        type GetOAuthConfigCallback = (error: (Error|null), response?: model.OAuthConfigResponse) => void;

        /** Calls GetOAuthConfig. */
        type GetOAuthConfig = {
          (request: model.IOAuthConfigRequest, callback: model.TreeHole.GetOAuthConfigCallback): void;
          (request: model.IOAuthConfigRequest): Promise<model.OAuthConfigResponse>;
          readonly name: "GetOAuthConfig";
          readonly path: "/model.TreeHole/GetOAuthConfig";
          readonly requestType: "OAuthConfigRequest";
          readonly responseType: "OAuthConfigResponse";
          readonly requestStream: undefined;
          readonly responseStream: undefined;
        };

        /**
         * Callback as used by {@link model.TreeHole#oAuthLogin}.
         * @param error Error, if any
         * @param [response] OAuthLoginResponse
         */
        type OAuthLoginCallback = (error: (Error|null), response?: model.OAuthLoginResponse) => void;

        /** Calls OAuthLogin. */
        type OAuthLogin = {
          (request: model.IOAuthLoginRequest, callback: model.TreeHole.OAuthLoginCallback): void;
          (request: model.IOAuthLoginRequest): Promise<model.OAuthLoginResponse>;
          readonly name: "OAuthLogin";
          readonly path: "/model.TreeHole/OAuthLogin";
          readonly requestType: "OAuthLoginRequest";
          readonly responseType: "OAuthLoginResponse";
          readonly requestStream: undefined;
          readonly responseStream: undefined;
        };
    }
}
